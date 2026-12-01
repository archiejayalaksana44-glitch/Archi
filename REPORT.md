# Research Report — Tools, Data Sources & Market Intelligence
*Prepared 1 December 2026. Not investment advice.*

---

## 0. What I changed about the request (and why)

| Your ask | Problem | What I did instead |
|---|---|---|
| "Research tools for my business" | The repo is empty and the business isn't named, so tool picks can't be tailored. | Aimed at what your connected accounts show: **trading/investing (Pluang: US stocks, IDX, crypto)** plus small-business and content work. **Tell me the business and I'll re-rank section 3.** |
| "Test it first" | Most paid apps need an account and sign-up. I can't create accounts for you. | I **tested every free data source/API live** (results below). Paid apps are marked *not tested* and judged on research only. |
| "Run in the background, full access" | This cloud container is wiped when the session ends, so nothing runs 24/7 on its own. | I built a **script that produces the brief** (`tools/daily_brief.py`). It can run as a **scheduled task** that sends you a summary each day. I need your time zone and preferred time to set that up (see the end). |
| "Full access to everything" | Your Pluang connection can **place real buy/sell orders**. | I used it **read-only** (prices only). I will never trade unless you give an explicit order for a specific trade. Recommendation: don't give any AI unattended trading rights. |

---

## 1. Market & geopolitics snapshot (live data, 1 Dec 2026, ~21:00 UTC)

### The one thing to understand
**The Fed is raising rates, not cutting them, and the dollar is strong.** That one fact explains most of the moves below. When cash and bonds pay ~5%, assets that pay nothing (gold, silver, bitcoin) get sold.

| Asset | Level | 1 month | Read |
|---|---:|---:|---|
| S&P 500 | 7,405 | −1.8% | Choppy, mild pullback |
| Nasdaq 100 | 27,529 | −1.6% | Tech bounced +1.7% today |
| **US 10-yr yield** | **4.94%** | ↑ | Near 5%, highest pressure point |
| US Dollar Index | 104.7 | +2.9% | Yearly highs |
| **Gold** | **$3,642/oz** | −8.3% | **~−35% from Jan 2026 record (~$5,590)** |
| Silver | $43.50 | −14.2% | Falling faster than gold |
| Brent oil | $92 | −12.2% | Jumped ~5% today on Hormuz tanker attacks |
| **Bitcoin** | **$60,450** (Rp 1.11 bn) | ~−22% in Nov | Worst month since 2022 |
| Ethereum | $1,684 | — | |
| **IHSG** | 5,394 | +5.8% | Rebounding from early-Nov low |
| **USD/IDR** | ~18,300–18,385 | +1.0% | **Rupiah near record low** |
| VIX | 19.3 | −8.9% | Moderate fear, easing |

*Sources: Yahoo Finance, FRED, CoinGecko and the Pluang feed. I checked them against each other and they agree (Pluang BTC Rp 1,109,179,448 ≈ CoinGecko Rp 1,111,102,885).*

### Key stories, by theme

**🇺🇸 Fed & rates.** The FOMC meets **Dec 8–9**. Polymarket gives a **94% chance of a 25bp hike**, and the core PCE inflation gauge was 3.8% in October. Watch **US jobs report (Dec 4)** and **CPI (~Dec 10)**. A hot print raises the odds of more hikes in 2027.

**🛢️ Gulf / Iran war / oil.** Iran says **three tankers hit mines near the Strait of Hormuz** on Dec 1. Iran is also attacking the tugboats that keep shipping moving, and the US is blockading Iran. The signals conflict. **Goldman cut its oil forecasts** on talk of a deal to reopen Hormuz. **Citi says $150 oil** if the disruption lasts, and ADNOC says Hormuz flows won't be fully back until H1 2027. → Oil is a **two-way, headline-driven bet**, not a trend.

**🥇 Gold & silver.** The drop is driven by rate-hike expectations, a strong dollar and ETF outflows. Some central banks (Turkey, Russia, Azerbaijan) are **selling** gold to defend their currencies. Analysts call the current bounce a correction inside a downtrend, not a reversal yet.

**₿ Crypto.** US spot bitcoin ETFs had **record outflows of ~$5.8–6.2bn in November**. BlackRock's IBIT accounted for $5.2bn, and 2026 is on track to be the funds' first year of net outflows. Polymarket puts a **46% chance BTC dips to $55k by Dec 31** (9% for $45k).

**🤖 AI & chips.** Nvidia beat with **$115.8bn revenue and a $130bn guide**, but its margin guide slipped (71–72% vs 74.9%). The **US now requires export licences for advanced chips to Indonesia, Malaysia, Singapore, Thailand and Brazil**, over the risk of diversion to China. Reuters reported **$13bn in Nvidia deals tied to an Alibaba unit through Megaspeed**, and Rubio wants it probed. Amazon launched an open-weight AI model and a new chip.

**🇺🇦 Russia–Ukraine.** Peace-talk manoeuvring continues. Zelensky rejected a US-mediated deal he says makes Ukraine pay, and Italy's Meloni is open to talks.

**🇨🇳 US–China.** The US is warning firms about rising risk in China as Beijing's new rules target supply chains. Beijing paused a critical-minerals ban to avoid escalation.

**🏦 Hedge funds (Q3 13F filings, holdings as of 30 Sep).** **Berkshire** was a net seller: it trimmed Bank of America, doubled Lennar, added Delta and bought back ~$9.6bn of its own stock. **Bridgewater** cut S&P 500 ETFs by ~$2.9bn and Nvidia by ~30%, and added Applied Materials, Micron and AppLovin. **ARK** added ~85% to Nvidia. Across funds, Meta was the most widely bought and Alphabet the most widely sold. ⚠️ 13Fs are 45+ days old by design, so they show where funds *were*.

### What this means for you (as an IDR-based investor)
1. **The rupiah is your hidden position.** BI made a surprise hike to **6.00%** in November, and the rupiah still hit record lows. Jakarta Globe cites forecasts of **Rp 19,500 in 2027**. Any USD asset (US stocks, BTC, gold) gains in rupiah terms if the rupiah keeps weakening. The flip side: buying USD assets **now, at a record-weak rupiah**, loses money if the rupiah recovers.
2. **Fed week (Dec 8–9) is the main volatility event.** It matters most for gold, BTC and growth stocks. Waiting for the decision costs little if you are planning to add to positions.
3. **Oil headlines are binary.** A Hormuz deal could drop oil sharply, and escalation could spike it. Treat energy positions as event bets with sized-down risk.
4. **Nvidia's new licence rule names Indonesia.** That matters for Indonesian data-centre and tech plays, and for any local AI-infrastructure business ideas.

---

## 2. Data sources — tested live today

| Source | What it gives | Cost | Test result | Decision |
|---|---|---|---|---|
| **Pluang MCP** (already connected) | Prices in IDR for US stocks, IDX, crypto; news; your portfolio | Free with account | ✅ Worked | **ADOPT**, read-only. Never unattended trading. |
| **Yahoo Finance chart API** | Indices, gold, silver, oil, FX, IHSG, VIX | Free, no key | ✅ Worked | **ADOPT** (in script) |
| **CoinGecko** | Crypto in USD + IDR | Free, no key | ✅ Worked | **ADOPT** (in script) |
| **FRED** (St. Louis Fed) | US yields, inflation, macro series | Free | ✅ Worked | **ADOPT** (in script) |
| **Google News RSS** | Headlines by topic, last 24h | Free | ✅ Worked; Reuters/WSJ/Bloomberg ranked first | **ADOPT** (in script) |
| **Polymarket API** | Crowd-priced odds on Fed, elections, wars, BTC | Free (read) | ✅ Worked | **ADOPT as a signal only.** Check whether betting is legal for you before trading on it. |
| **SEC EDGAR** | 13F hedge-fund holdings, insider trades | Free | ✅ Worked | **ADOPT** for hedge-fund tracking |
| **World Bank API** | Indonesia GDP, macro data | Free | ✅ Worked | Keep for occasional macro checks |
| **Frankfurter FX** | Official FX rates | Free | ✅ Worked (USD/IDR 18,361) after following a redirect | Optional backup |
| **GDELT** | Global news firehose | Free | ❌ Rate-limited (1 request per 5s), timeouts, mostly off-topic non-English results | **SKIP**, replaced by Google News |

---

## 3. Apps, websites & AI tools — evaluated

Legend: **ADOPT** = use now · **TRY** = worth a test · **SKIP** = not worth it for you now

### Markets & investing
| Tool | What it does | What it automates for you | Cost | Decision / alternative |
|---|---|---|---|---|
| **TradingView** | Charts, screeners, price alerts, news, community ideas | Price/indicator **alerts pushed to your phone**, so you stop watching charts | Free tier; paid ~$15–60/mo | **ADOPT** (free tier). Alternative: Stockbit charts for IDX. *Not tested (needs account).* |
| **Stockbit** | IDX trading, fundamentals, Indonesia's largest investor community ("Stream") | Screeners, fundamentals in one place, community sentiment on IDX names | Free; Pro paid | **TRY** if you trade IDX actively. Pluang covers IDX execution but has less research. *Not tested.* |
| **13f.finance / 13F Insight** | Hedge-fund holdings and consensus trades | Saves reading raw SEC filings each quarter | Free tiers | **TRY** quarterly (next season mid-Feb 2027). Free alternative: EDGAR directly (tested). |
| **Quiver Quantitative** | US Congress trades, lobbying, alternative data | Alerts when politicians trade | Free/paid | **TRY**, optional. Interesting but low signal. |
| **OpenBB** | Open-source Python research terminal | Data pulls and analysis scripts | Free | **TRY** only if you'll code; my script already covers the basics. |
| **AlphaSense / Bloomberg / FactSet** | Institutional research | Everything, at institutional quality | $10k–30k+/yr | **SKIP.** Overkill unless you manage outside money. Claude plus the free sources above covers ~80% of it. |
| **Daloopa / LSEG connectors** (installed in your Claude) | Pro-grade financial models, earnings data | Earnings prep, DCF and comps | Need paid subscriptions + sign-in | **SKIP** for now; can't authorise from here. |

### Business automation & AI
| Tool | What it does | What it automates | Cost | Decision / alternative |
|---|---|---|---|---|
| **Claude scheduled tasks** | Runs a prompt on a schedule in the cloud | **Your daily brief**, delivered without you asking. This is the real version of "run in the background". | Included in your plan's usage | **ADOPT.** Ready to set up once you give a time. |
| **Zapier** (already connected) | Connects 8,000+ apps | e.g. email the brief to you, save it to Google Sheets, post to Notion | Free tier; AI tiers add ~$60/mo; costs scale fast | **ADOPT** for simple glue. Watch costs. |
| **Make** | Same idea, cheaper | Same | ~$9/mo starter | **Alternative** if Zapier gets expensive |
| **n8n** | Same, self-hostable, strongest AI-agent workflows | Same at high volume | Self-host free; cloud from ~$20/mo | **TRY** only if you or a developer will maintain it |
| **Notion** (already connected) | Docs/databases | Archive of daily briefs, investment journal, watchlists | Free/paid | **ADOPT** as the archive for the briefs |
| **Perplexity** | AI search with citations | Quick fact checks | Free/Pro ~$20/mo | **Optional.** Overlaps with Claude's web search. |

---

## 4. What I built: `tools/daily_brief.py`

One command produces a markdown brief with:
- **Markets table** (S&P, Nasdaq, IHSG, VIX, gold, silver, Brent, WTI, DXY, USD/IDR) with 1-day and 1-month change
- **US 10-year yield**
- **Crypto** in USD and IDR
- **Headlines** for 8 watch topics (Gulf/oil, Russia-Ukraine, US-China chips, Fed, gold, crypto, AI/big tech, Indonesia), trusted outlets first
- **Prediction-market odds** on macro and political events

```bash
python3 tools/daily_brief.py > brief.md
```

It uses only the Python standard library, needs no API keys, and was tested end-to-end today. If any source fails, the brief says so instead of silently showing old data. To change what it tracks, edit `MARKETS`, `COINS` or `NEWS_TOPICS` at the top of the file.

---

## 5. Sources used
- Markets/Fed: [FXStreet](https://www.fxstreet.com/analysis/gold-bitcoin-and-oil-navigating-the-december-fed-gauntlet-after-a-bruising-november-202612010924), [Admiral Markets week ahead](https://admiralmarkets.com/analytics/traders-blog/week-ahead-30-november-4-december-2026), [Investing.com](https://www.investing.com/news/commodities-news/golds-rebound-what-the-data-says-ahead-of-the-december-fomc-93CH-5059013)
- Gold: [Beinsure](https://beinsure.com/news/gold-price-crashes-from-record-high/), [Morningstar](https://global.morningstar.com/en-gb/markets/investors-keep-buying-gold-etfs-even-prices-fall), [CNBC](https://www.cnbc.com/2026/04/15/central-banks-were-buying-gold-at-record-levels-why-are-they-selling-now.html)
- Crypto: [The Block](https://www.theblock.co/news/markets/2026-12-01-spot-bitcoin-etfs-report-worst-month-on-record-november-447656), [crypto.news](https://crypto.news/bitcoin-monthly-price-etf-outflows-november-2026/)
- Indonesia: [MerahPutih](https://www.merahputih.com/post/read/ihsg-dan-rupiah-hari-ini-bertolak-belakang-saat-pembukaan-perdagangan-26-november-2026), [Legawa](https://legawa.com/ekonomi/kilas-ekonomi-22-november-2026/), [ChatNews](https://chatnews.id/intervensi-bi-ihsg-30-november-2026), Jakarta Globe and Kontan via Google News
- Geopolitics: [Geopolitics Explained, 29 Nov](https://geopoliticsexplained.substack.com/p/this-week-in-geopolitics-29th-november), [The GeoView](https://thegeoview.substack.com/p/monday-brief-week-in-review-23-november-2026-29-november-2026); Reuters, WSJ and Bloomberg headlines via Google News
- AI/Nvidia: [CNBC](https://www.cnbc.com/2026/11/18/nvidia-earnings-market-analysis.html), [TradingView](https://www.tradingview.com/news/tradingview:b204c8c0db475:0-key-facts-nvidia-nov-17-earnings-106-growth-buyer-and-chip-limits/), [Yahoo Finance](https://finance.yahoo.com/markets/stocks/articles/nvidia-earnings-live-updates-commentary-213634774.html)
- 13F: [BBAE](https://www.bbae.com/blog/13f-highlights-where-top-investors-moved-in-q3-2026/), [13F Insight](https://13finsight.com/trends/hedge-fund-buys), [Manifest13F – Bridgewater](https://manifest13f.com/fund/1350694)
- Tools: [AIMultiple](https://aimultiple.com/ai-financial-research), [Digital Applied – Zapier/Make/n8n](https://www.digitalapplied.com/blog/zapier-vs-make-vs-n8n-2026), [Ajaib – Indonesian stock apps](https://ajaib.co.id/belajar/saham/aplikasi-saham-terbaik-2026-fitur-unggulan-tips-memilih-dan-kelebihan)

*Caveat: several geopolitics summaries come from newsletters and aggregators. Where a claim came from only one weak source (e.g., the Ras Tanura refinery strike), I left it out or flagged it.*
