#!/usr/bin/env python3
"""Daily market + geopolitics brief from free, keyless data sources.

Sources (all tested 2026-12-01, no API key needed):
  Yahoo Finance chart API  - indices, gold, silver, oil, dollar, IHSG, USD/IDR, VIX
  CoinGecko                - crypto in USD and IDR
  FRED (CSV download)      - US 10-year Treasury yield
  Google News RSS          - latest headlines per watch topic (trusted outlets first)
  Polymarket Gamma API     - crowd-priced odds on political/macro events

Usage:  python3 tools/daily_brief.py            -> prints a markdown brief
        python3 tools/daily_brief.py > brief.md
Only the standard library is used, so it runs anywhere Python 3.9+ runs.
"""
import csv
import io
import json
import sys
import urllib.parse
import urllib.error
import xml.etree.ElementTree as ET
import urllib.request
from datetime import datetime, timezone

UA = {"User-Agent": "Mozilla/5.0 (daily-brief script)"}

MARKETS = {
    "S&P 500": "^GSPC",
    "Nasdaq 100": "^NDX",
    "IHSG (Jakarta)": "^JKSE",
    "VIX (fear gauge)": "^VIX",
    "Gold (USD/oz)": "GC=F",
    "Silver (USD/oz)": "SI=F",
    "Brent oil (USD/bbl)": "BZ=F",
    "WTI oil (USD/bbl)": "CL=F",
    "US Dollar Index": "DX-Y.NYB",
    "USD/IDR": "IDR=X",
}
COINS = ["bitcoin", "ethereum", "solana"]
NEWS_TOPICS = {
    "Gulf / Hormuz / oil": "strait of hormuz OR iran oil",
    "Russia-Ukraine": "russia ukraine war peace",
    "US-China / chips": "china export controls chips tariffs",
    "Federal Reserve / rates": "federal reserve fomc rate",
    "Gold & silver": "gold price OR silver price",
    "Crypto": "bitcoin ETF",
    "AI & big tech": "nvidia OR openai OR AI chips",
    "Indonesia economy": "indonesia rupiah OR IHSG OR bank indonesia",
}
# Outlets ranked first when present; everything else fills in after.
TRUSTED = ("Reuters", "Bloomberg", "WSJ", "Financial Times", "CNBC", "AP News", "Associated Press",
           "BBC", "Nikkei", "The Economist", "Barron's", "MarketWatch", "Jakarta Globe", "Kontan", "Bisnis")


def get(url, timeout=20):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read().decode("utf-8", "replace")


def safe(fn, label):
    try:
        return fn()
    except Exception as e:  # report, never hide, a failed source
        return f"_{label} unavailable: {type(e).__name__}: {e}_"


def markets():
    rows = ["| Asset | Last | 1-day | 1-month |", "|---|---:|---:|---:|"]
    for name, sym in MARKETS.items():
        try:
            u = f"https://query1.finance.yahoo.com/v8/finance/chart/{urllib.parse.quote(sym)}?range=1mo&interval=1d"
            q = json.loads(get(u))["chart"]["result"][0]["indicators"]["quote"][0]["close"]
            c = [x for x in q if x]
            d1 = (c[-1] / c[-2] - 1) * 100
            m1 = (c[-1] / c[0] - 1) * 100
            rows.append(f"| {name} | {c[-1]:,.2f} | {d1:+.1f}% | {m1:+.1f}% |")
        except Exception as e:
            rows.append(f"| {name} | n/a ({type(e).__name__}) | | |")
    return "\n".join(rows)


def crypto():
    u = ("https://api.coingecko.com/api/v3/simple/price?ids=" + ",".join(COINS)
         + "&vs_currencies=usd,idr&include_24hr_change=true")
    d = json.loads(get(u))
    rows = ["| Coin | USD | IDR | 24h |", "|---|---:|---:|---:|"]
    for c in COINS:
        x = d[c]
        rows.append(f"| {c.title()} | {x['usd']:,.2f} | {x['idr']:,.0f} | {x.get('usd_24h_change', 0):+.1f}% |")
    return "\n".join(rows)


def us10y():
    rows = [r for r in csv.reader(io.StringIO(get("https://fred.stlouisfed.org/graph/fredgraph.csv?id=DGS10"))) if r[1:] and r[1]]
    return f"US 10-year Treasury yield: **{rows[-1][1]}%** (as of {rows[-1][0]}, FRED)"


def headlines():
    # Google News RSS search: free, keyless, English, last 24h.
    out = []
    for topic, q in NEWS_TOPICS.items():
        try:
            u = ("https://news.google.com/rss/search?hl=en-US&gl=US&ceid=US:en&q="
                 + urllib.parse.quote(q + " when:1d"))
            items = [(i.findtext("title") or "", i.findtext("link") or "", i.findtext("source") or "")
                     for i in ET.fromstring(get(u)).iter("item")]
            items.sort(key=lambda t: 0 if any(o.lower() in t[2].lower() for o in TRUSTED) else 1)
            out.append(f"**{topic}**")
            out += [f"- [{t.rsplit(' - ', 1)[0]}]({l}) ({src})" for t, l, src in items[:4]] or ["- no articles in last 24h"]
        except Exception as e:
            out.append(f"**{topic}** - news feed unavailable ({type(e).__name__})")
    return "\n".join(out)


def prediction_markets():
    allm = json.loads(get("https://gamma-api.polymarket.com/markets?active=true&closed=false&order=volume24hr&ascending=false&limit=200"))
    d = [m for m in allm if any(w in m["question"].lower() + " " for w in MACRO_WORDS)][:12]
    rows = ["| Question | Yes odds | 24h volume |", "|---|---:|---:|"]
    for m in d:
        try:
            yes = float(json.loads(m["outcomePrices"])[0]) * 100
        except Exception:
            yes = float("nan")
        rows.append(f"| {m['question']} | {yes:.0f}% | ${float(m.get('volume24hr') or 0):,.0f} |")
    return "\n".join(rows)


def main():
    now = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC")
    parts = [
        f"# Daily Brief - {now}",
        "## Markets", safe(markets, "Markets"),
        safe(us10y, "FRED"),
        "## Crypto", safe(crypto, "CoinGecko"),
        "## Headlines (last 24h)", safe(headlines, "News feed"),
        "## What the crowd is betting on (Polymarket, macro & politics, top by 24h volume)", safe(prediction_markets, "Polymarket"),
        "_Data is informational, not investment advice. Free feeds can be delayed 15+ minutes._",
    ]
    sys.stdout.write("\n\n".join(parts) + "\n")


if __name__ == "__main__":
    main()
