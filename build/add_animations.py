"""Inject click-to-reveal (fade-in) animations into slides.

Shapes whose name starts with REV_<step>_<x> are revealed on click <step>;
all shapes sharing a step appear together. Works in PowerPoint, Keynote and
Google Slides (main click sequence, no triggers).
"""
import re
import sys
import zipfile
import shutil

src, dst = sys.argv[1], sys.argv[2]


def effect(ids, spid, first):
    node = "clickEffect" if first else "withEffect"
    a, b, c = ids
    return (
        f'<p:par><p:cTn id="{a}" presetID="10" presetClass="entr" presetSubtype="0" fill="hold" nodeType="{node}">'
        f'<p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>'
        f'<p:set><p:cBhvr><p:cTn id="{b}" dur="1" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst></p:cTn>'
        f'<p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl><p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst></p:cBhvr>'
        f'<p:to><p:strVal val="visible"/></p:to></p:set>'
        f'<p:animEffect transition="in" filter="fade"><p:cBhvr><p:cTn id="{c}" dur="400"/>'
        f'<p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl></p:cBhvr></p:animEffect>'
        f'</p:childTnLst></p:cTn></p:par>'
    )


def timing(steps):
    nid = [2]

    def nxt():
        nid[0] += 1
        return nid[0]

    pars = []
    for step in sorted(steps):
        outer, inner = nxt(), nxt()
        effs = []
        for k, spid in enumerate(steps[step]):
            effs.append(effect((nxt(), nxt(), nxt()), spid, k == 0))
        pars.append(
            f'<p:par><p:cTn id="{outer}" fill="hold"><p:stCondLst><p:cond delay="indefinite"/></p:stCondLst><p:childTnLst>'
            f'<p:par><p:cTn id="{inner}" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>'
            + "".join(effs)
            + "</p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par>"
        )
    bld = "".join(f'<p:bldP spid="{sp}" grpId="0" animBg="1"/>' for st in sorted(steps) for sp in steps[st])
    return (
        '<p:timing><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst>'
        '<p:seq concurrent="1" nextAc="seek"><p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst>'
        + "".join(pars)
        + '</p:childTnLst></p:cTn><p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst>'
        '<p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst></p:seq>'
        "</p:childTnLst></p:cTn></p:par></p:tnLst>"
        f"<p:bldLst>{bld}</p:bldLst></p:timing>"
    )


zin = zipfile.ZipFile(src)
zout = zipfile.ZipFile(dst + ".tmp", "w", zipfile.ZIP_DEFLATED)
for item in zin.infolist():
    data = zin.read(item.filename)
    if re.match(r"ppt/slides/slide\d+\.xml$", item.filename):
        xml = data.decode("utf-8")
        steps = {}
        for m in re.finditer(r'<p:cNvPr id="(\d+)" name="REV_(\d+)_[^"]*"', xml):
            steps.setdefault(int(m.group(2)), []).append(m.group(1))
        if steps:
            assert "<p:timing" not in xml
            t = timing(steps)
            if "<p:extLst>" in xml.split("</p:cSld>")[-1]:
                head, tail = xml.rsplit("</p:cSld>", 1)
                tail = tail.replace("<p:extLst>", t + "<p:extLst>", 1)
                xml = head + "</p:cSld>" + tail
            else:
                xml = xml.replace("</p:sld>", t + "</p:sld>")
            print(item.filename, {k: len(v) for k, v in sorted(steps.items())})
            data = xml.encode("utf-8")
    zout.writestr(item, data)
zout.close()
shutil.move(dst + ".tmp", dst)
