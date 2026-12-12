// Build: Uang Jajan Habis ke Mana? — Sesi 1 Literasi Keuangan
const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const fa = require("react-icons/fa");
const { applyTheme } = require("/root/.claude/skills/synced/f946c538-c064-4866-aa93-a34a9e203f03_c5adeedd-9d48-4c22-9aa4-c6c6b6f8ebe7/pptx/scripts/apply_theme.js");

const OUT = process.argv[2] || "Uang-Jajan-Habis-ke-Mana.pptx";

// ---------- palette ----------
const HEX = {
  ink: "1B1446", muted: "5E5A7A", white: "FFFFFF", lav: "F3F0FF",
  violet: "5B2EFF", lime: "C6F432", coral: "FF6B6B", sun: "FFC83D",
  teal: "2EC4B6", pink: "FF8FD8", softViolet: "B9AEF5", night: "2A2160",
  lavText: "CFC8FF", coralTint: "FFF0F0",
};
const THEME = {
  name: "Uang Jajan Fresh",
  headFontFace: "Arial Black",
  bodyFontFace: "Calibri",
  colors: {
    dk1: HEX.ink, lt1: HEX.white, dk2: HEX.muted, lt2: HEX.lav,
    accent1: HEX.violet, accent2: HEX.lime, accent3: HEX.coral,
    accent4: HEX.sun, accent5: HEX.teal, accent6: HEX.pink,
    hlink: HEX.violet, folHlink: "8A6CFF",
  },
};

const W = 13.333, H = 7.5;
const HEAD = "+mj-lt";

// ---------- helpers: images ----------
async function svgPng(svg, w, h) {
  const buf = await sharp(Buffer.from(svg)).resize(w, h).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}
async function icon(name, color, size = 256) {
  const Comp = fa[name];
  if (!Comp) throw new Error("icon missing: " + name);
  const svg = ReactDOMServer.renderToStaticMarkup(
    React.createElement(Comp, { color: "#" + color, size: String(size) })
  );
  return svgPng(svg, size, size);
}
function bgSvg(dark) {
  const w = 2666, h = 1500;
  if (dark) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
      <defs><filter id="b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="140"/></filter></defs>
      <rect width="100%" height="100%" fill="#${HEX.ink}"/>
      <g filter="url(#b)">
        <ellipse cx="${w * 0.88}" cy="${h * 0.12}" rx="620" ry="480" fill="#${HEX.violet}" opacity="0.75"/>
        <ellipse cx="${w * 0.05}" cy="${h * 1.0}" rx="520" ry="380" fill="#${HEX.lime}" opacity="0.22"/>
        <ellipse cx="${w * 0.98}" cy="${h * 0.98}" rx="420" ry="340" fill="#${HEX.coral}" opacity="0.35"/>
        <ellipse cx="${w * 0.35}" cy="${h * 0.0}" rx="420" ry="220" fill="#${HEX.pink}" opacity="0.18"/>
      </g>
      <circle cx="${w * 0.9}" cy="${h * 0.85}" r="420" fill="none" stroke="#FFFFFF" stroke-opacity="0.06" stroke-width="3"/>
      <circle cx="${w * 0.9}" cy="${h * 0.85}" r="300" fill="none" stroke="#FFFFFF" stroke-opacity="0.05" stroke-width="3"/>
      <circle cx="${w * 0.03}" cy="${h * 0.1}" r="260" fill="none" stroke="#FFFFFF" stroke-opacity="0.05" stroke-width="3"/>
    </svg>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <defs><filter id="b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="150"/></filter></defs>
    <rect width="100%" height="100%" fill="#FBFAFF"/>
    <g filter="url(#b)">
      <ellipse cx="${w * 0.97}" cy="${h * 0.02}" rx="520" ry="360" fill="#${HEX.violet}" opacity="0.16"/>
      <ellipse cx="${w * 0.0}" cy="${h * 1.02}" rx="460" ry="320" fill="#${HEX.lime}" opacity="0.35"/>
      <ellipse cx="${w * 1.0}" cy="${h * 1.05}" rx="360" ry="260" fill="#${HEX.coral}" opacity="0.14"/>
    </g>
    <circle cx="${w * 0.965}" cy="${h * 0.06}" r="230" fill="none" stroke="#${HEX.violet}" stroke-opacity="0.10" stroke-width="3"/>
    <circle cx="${w * 0.965}" cy="${h * 0.06}" r="150" fill="none" stroke="#${HEX.violet}" stroke-opacity="0.08" stroke-width="3"/>
  </svg>`;
}

(async () => {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE";
  pres.title = "Uang Jajan Habis ke Mana? — Sesi 1 Literasi Keuangan";
  pres.subject = "Literasi keuangan & ekonomi sehari-hari untuk remaja";
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  const C = pres.SchemeColor;

  const darkBg = await svgPng(bgSvg(true), 2666, 1500);
  const lightBg = await svgPng(bgSvg(false), 2666, 1500);

  // icon cache
  const ic = {};
  async function I(name, color) {
    const k = name + color;
    if (!ic[k]) ic[k] = await icon(name, color);
    return ic[k];
  }

  // ---------- layouts ----------
  const titlePh = (color) => ({
    placeholder: {
      options: { name: "title", type: "title", x: 0.6, y: 0.82, w: 12.1, h: 0.8,
        fontSize: 28, bold: true, color, align: "left", valign: "middle", margin: 0, fontFace: HEAD },
      text: "",
    },
  });
  pres.defineSlideMaster({
    title: "LIGHT", background: { data: lightBg },
    objects: [titlePh(C.text1)],
    slideNumber: { x: 12.35, y: 7.0, w: 0.5, h: 0.3, fontSize: 10, color: C.text2, align: "right" },
  });
  pres.defineSlideMaster({
    title: "DARK", background: { data: darkBg },
    objects: [titlePh(C.background1)],
    slideNumber: { x: 12.35, y: 7.0, w: 0.5, h: 0.3, fontSize: 10, color: HEX.lavText, align: "right" },
  });
  pres.defineSlideMaster({ title: "DARK_FREE", background: { data: darkBg },
    slideNumber: { x: 12.35, y: 7.0, w: 0.5, h: 0.3, fontSize: 10, color: HEX.lavText, align: "right" } });

  // ---------- drawing helpers ----------
  const shadow = () => ({ type: "outer", color: HEX.ink, opacity: 0.12, blur: 10, offset: 3, angle: 90 });
  let objN = 0;
  const nm = (p) => `${p}_${++objN}`;

  function kicker(s, text, opts = {}) {
    const w = text.length * 0.088 + 0.45;
    s.addText(text, {
      shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.18,
      x: opts.x ?? 0.6, y: opts.y ?? 0.32, w, h: 0.36,
      fill: { color: opts.fill ?? C.accent1 }, color: opts.color ?? C.background1,
      fontSize: 11, bold: true, align: "center", valign: "middle", margin: 0, charSpacing: 1,
      isTextBox: true, objectName: opts.name ?? nm("kicker"),
    });
  }
  function card(s, x, y, w, h, fill = C.background1, name, sh = true) {
    const o = { x, y, w, h, fill: { color: fill }, rectRadius: 0.16, line: { type: "none" }, objectName: name ?? nm("card") };
    if (sh) o.shadow = shadow();
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, o);
  }
  async function iconCircle(s, iconName, iconColor, x, y, d, fill, name) {
    s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: fill }, line: { type: "none" }, objectName: (name ?? nm("iconbg")) + "_bg" });
    const p = d * 0.52;
    s.addImage({ data: await I(iconName, iconColor), x: x + (d - p) / 2, y: y + (d - p) / 2, w: p, h: p,
      altText: iconName.replace("Fa", "") + " icon", objectName: (name ?? nm("icon")) + "_ic" });
  }
  function txt(s, text, o) {
    s.addText(text, Object.assign({ isTextBox: true, margin: 0, color: C.text1, fontSize: 14, valign: "top", objectName: nm("txt") }, o));
  }
  let SEC;
  const sec = (t) => { SEC = t; pres.addSection({ title: t }); };
  const L = (masterName, title) => {
    const s = pres.addSlide({ masterName, sectionTitle: SEC });
    if (title) s.addText(title, { placeholder: "title" });
    return s;
  };

  // ============ 1. COVER ============
  sec("Pembuka");
  {
    const s = pres.addSlide({ masterName: "DARK_FREE", sectionTitle: SEC });
    kicker(s, "SESI 1 · LITERASI KEUANGAN", { x: 0.8, y: 1.35, fill: C.accent2, color: C.text1 });
    txt(s, [
      { text: "Uang Jajan", options: { color: C.background1, breakLine: true } },
      { text: "Habis ke Mana?", options: { color: C.accent2 } },
    ], { x: 0.8, y: 1.95, w: 7.6, h: 2.5, fontSize: 58, bold: true, fontFace: HEAD, valign: "middle", lineSpacingMultiple: 0.95 });
    txt(s, "Ekonomi sehari-hari untuk remaja yang mau mandiri.", { x: 0.8, y: 4.6, w: 7.2, h: 0.5, fontSize: 20, italic: true, color: HEX.lavText });
    s.addShape(pres.shapes.LINE, { x: 0.8, y: 6.15, w: 0.6, h: 0, line: { color: HEX.lime, width: 2 } });
    txt(s, "[Nama]  ·  [Sekolah]  ·  [Tanggal]", { x: 0.8, y: 6.3, w: 6, h: 0.4, fontSize: 14, color: C.background1, bold: true });
    // abstract composition
    await iconCircle(s, "FaWallet", HEX.ink, 8.55, 1.55, 3.5, HEX.lime);
    await iconCircle(s, "FaCoins", HEX.white, 11.35, 0.85, 1.55, HEX.coral);
    s.addText("?", { shape: pres.shapes.OVAL, x: 8.0, y: 4.85, w: 1.25, h: 1.25, fill: { color: HEX.sun }, line: { type: "none" },
      fontSize: 40, bold: true, fontFace: HEAD, color: C.text1, align: "center", valign: "middle", margin: 0, isTextBox: true, objectName: "cover_q" });
    await iconCircle(s, "FaCreditCard", HEX.white, 11.75, 4.6, 1.1, HEX.violet);
    await iconCircle(s, "FaShoppingCart", HEX.ink, 11.0, 3.1, 0.85, HEX.pink);
    s.addText("“Cuma Rp10.000…”", { shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.2, x: 9.4, y: 5.6, w: 2.4, h: 0.5, rotate: -6,
      fill: { color: HEX.white }, color: C.text1, fontSize: 14, bold: true, align: "center", valign: "middle", margin: 0, isTextBox: true, objectName: "cover_sticker" });
    s.addNotes("Buka dengan pertanyaan langsung: \"Siapa yang uang jajannya pernah habis sebelum waktunya?\" Perkenalkan diri singkat (nama, sekolah/kampus). Ganti placeholder [Nama] · [Sekolah] · [Tanggal] sebelum presentasi.");
  }

  // ============ 2. ICE BREAKING ============
  {
    const s = L("LIGHT", "Angkat Tangan Kalau Kamu Pernah...");
    kicker(s, "02 · ICE BREAKING");
    await iconCircle(s, "FaHandPaper", HEX.ink, 11.45, 0.55, 1.2, HEX.sun);
    const items = [
      ["Uang jajan habis sebelum akhir minggu.", "FaWallet", HEX.coral],
      ["Checkout barang karena flash sale atau mikir, “Cuma Rp10.000.”", "FaShoppingCart", HEX.violet],
      ["Nggak tahu pasti uang jajan habis untuk apa.", "FaSearch", HEX.teal],
    ];
    for (let i = 0; i < 3; i++) {
      const x = 0.6 + i * 4.15, y = 2.05, w = 3.85, h = 4.0, R = `REV_${i + 1}`;
      card(s, x, y, w, h, C.background1, `${R}_a`);
      s.addText(String(i + 1), { shape: pres.shapes.OVAL, x: x + 0.35, y: y + 0.35, w: 0.6, h: 0.6, fill: { color: HEX.ink }, line: { type: "none" },
        color: C.background1, fontSize: 18, bold: true, fontFace: HEAD, align: "center", valign: "middle", margin: 0, isTextBox: true, objectName: `${R}_b` });
      await iconCircle(s, items[i][1], HEX.white, x + w - 1.35, y + 0.3, 1.0, items[i][2], `${R}_c`);
      txt(s, items[i][0], { x: x + 0.35, y: y + 1.5, w: w - 0.7, h: 1.6, fontSize: 20, bold: true, objectName: `${R}_d` });
      s.addText([{ text: "Yang angkat tangan:  ", options: { bold: false } }, { text: "____ orang", options: { bold: true } }], {
        shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.2, x: x + 0.35, y: y + 3.2, w: w - 0.7, h: 0.48,
        fill: { color: C.background2 }, color: C.text2, fontSize: 14, align: "center", valign: "middle", margin: 0, isTextBox: true, objectName: `${R}_e` });
    }
    txt(s, "Kalau tanganmu terangkat, tenang — kamu nggak sendirian. Hari ini kita bongkar penyebabnya.", {
      x: 0.6, y: 6.3, w: 11.2, h: 0.45, fontSize: 17, italic: true, bold: true, color: C.accent1, objectName: "REV_4_a" });
    s.addNotes("INTERAKTIF (klik untuk memunculkan): klik 1–3 memunculkan kartu satu per satu. Bacakan, minta peserta angkat tangan, hitung kasar & tulis jumlahnya secara lisan (atau isi saat edit). Klik 4 memunculkan kalimat penutup.\nTips: ikut angkat tangan sendiri supaya suasana cair. Opsional: minta 1 peserta cerita barang \"cuma Rp10.000\" terakhir yang dia beli.");
  }

  // ============ 3. FAKTA ============
  sec("Konsep Dasar");
  {
    const s = L("LIGHT", "Punya Akses, Belum Tentu Paham");
    kicker(s, "03 · FAKTA LITERASI KEUANGAN REMAJA");
    txt(s, "Punya akses keuangan belum tentu paham cara mengelolanya.", { x: 0.6, y: 1.55, w: 9, h: 0.35, fontSize: 15, color: C.text2 });
    card(s, 0.6, 2.05, 6.55, 4.6);
    s.addChart(pres.charts.BAR, [{ name: "Indeks literasi", labels: ["15–17", "18–25", "26–35", "36–50", "51–79", "Nasional"], values: [5604, 7332, 7870, 7381, 6001, 6957] }], {
      x: 0.8, y: 2.2, w: 6.15, h: 4.35, barDir: "col", barGapWidthPct: 45,
      chartColors: [HEX.coral, HEX.softViolet, HEX.softViolet, HEX.softViolet, HEX.softViolet, HEX.violet],
      showTitle: true, title: "Indeks literasi keuangan per kelompok usia (%)", titleFontSize: 13, titleColor: HEX.ink, titleFontFace: "+mn-lt",
      showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: '0\\,00', dataLabelFontSize: 12, dataLabelColor: HEX.ink, dataLabelFontFace: "+mn-lt", dataLabelFontBold: true,
      valAxisHidden: true, valAxisMinVal: 0, valAxisMaxVal: 9000, valGridLine: { style: "none" }, catGridLine: { style: "none" },
      catAxisLabelColor: HEX.muted, catAxisLabelFontSize: 12, catAxisLabelFontFace: "+mn-lt", catAxisLineShow: false, showLegend: false,
      objectName: "chart_literasi_usia", altText: "Grafik batang indeks literasi keuangan per kelompok usia SNLIK 2026",
    });
    const stats = [
      ["56,04%", HEX.coral, "Literasi keuangan remaja 15–17 tahun — terendah dari semua kelompok usia (rata-rata nasional 69,57%)."],
      ["89,13%", HEX.violet, "Remaja 15–17 tahun sudah memakai layanan keuangan (rekening bank, e-wallet). Aksesnya tinggi, pahamnya belum."],
      ["763%", HEX.ink, "Lonjakan akun pinjol macet usia di bawah 19 tahun: 2.521 → 21.774 akun (semester I 2024 vs semester I 2025)."],
    ];
    stats.forEach(([n, col, d], i) => {
      const y = 2.05 + i * 1.6;
      card(s, 7.45, y, 5.28, 1.4);
      txt(s, n, { x: 7.7, y, w: 2.05, h: 1.4, fontSize: 30, bold: true, fontFace: HEAD, color: col, valign: "middle" });
      txt(s, d, { x: 9.8, y: y + 0.12, w: 2.75, h: 1.16, fontSize: 13, color: C.text1, valign: "middle" });
    });
    txt(s, "Sumber: SNLIK 2026 (OJK–LPS–BPS, rilis Agustus 2026); Statistik LPBBTI/Fintech Lending OJK, Juni 2025.", { x: 0.6, y: 6.85, w: 10, h: 0.3, fontSize: 10, color: C.text2, italic: true });
    s.addNotes("Pesan utama: 89% remaja sudah pakai layanan keuangan, tapi literasinya cuma 56% — ada GAP 33 poin. Artinya banyak yang sudah pegang e-wallet tapi belum paham cara mengelolanya.\nData 763%: jumlah akun pinjol macet usia <19 tahun naik dari 2.521 (Juni 2024) menjadi 21.774 (Juni 2025). Nilainya per akun kecil, tapi tren ini yang membuat OJK memperketat aturan (lihat slide 14).\nAngka SNLIK 2026 sudah dicek: nasional 69,57%; usia 15–17: literasi 56,04%, inklusi 89,13%; 18–25: 73,32%; 26–35: 78,70%; 36–50: 73,81%; 51–79: 60,01%.");
  }

  // ============ 4. KONSEP ============
  {
    const s = L("LIGHT", "Literasi Keuangan & Ilmu Ekonomi");
    kicker(s, "04 · PENGENALAN KONSEP");
    txt(s, [{ text: "Literasi keuangan ", options: { bold: true } }, { text: "adalah kemampuan seseorang dalam mengelola keuangan melalui tiga aspek:" }],
      { x: 0.6, y: 1.85, w: 7.0, h: 0.75, fontSize: 17 });
    const asp = [["TAHU", "Memahami konsep keuangan.", "FaLightbulb", HEX.violet, HEX.white], ["BISA", "Terampil menggunakan & mengelola uang.", "FaTools", HEX.coral, HEX.white], ["MAU", "Menerapkannya jadi kebiasaan sehari-hari.", "FaFire", HEX.lime, HEX.ink]];
    for (let i = 0; i < 3; i++) {
      const x = 0.75 + i * 2.4;
      await iconCircle(s, asp[i][2], asp[i][4], x + 0.3, 2.8, 1.45, asp[i][3]);
      if (i < 2) s.addImage({ data: await I("FaArrowRight", HEX.softViolet), x: x + 2.0, y: 3.33, w: 0.4, h: 0.4, altText: "arrow" });
      txt(s, asp[i][0], { x, y: 4.4, w: 2.05, h: 0.45, fontSize: 20, bold: true, fontFace: HEAD, align: "center" });
      txt(s, asp[i][1], { x, y: 4.88, w: 2.05, h: 0.9, fontSize: 14, color: C.text2, align: "center" });
    }
    card(s, 8.0, 1.85, 4.73, 3.95, C.text1);
    txt(s, "ILMU EKONOMI", { x: 8.35, y: 2.15, w: 4, h: 0.35, fontSize: 13, bold: true, color: C.accent2, charSpacing: 2 });
    txt(s, "Ilmu yang mempelajari bagaimana manusia memenuhi kebutuhan yang tidak terbatas dengan sumber daya (alat pemuas kebutuhan) yang terbatas.",
      { x: 8.35, y: 2.6, w: 4.05, h: 1.8, fontSize: 16, color: C.background1 });
    s.addText("Kebutuhan  ∞", { shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.2, x: 8.35, y: 4.75, w: 1.95, h: 0.55, fill: { color: HEX.coral }, color: C.background1, fontSize: 15, bold: true, align: "center", valign: "middle", margin: 0, isTextBox: true });
    s.addText("Sumber daya terbatas", { shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.2, x: 10.4, y: 4.75, w: 2.0, h: 0.55, fill: { color: HEX.sun }, color: C.text1, fontSize: 13, bold: true, align: "center", valign: "middle", margin: 0, isTextBox: true });
    card(s, 0.6, 6.05, 12.13, 0.8, C.accent2, undefined, false);
    await iconCircle(s, "FaLink", HEX.white, 0.8, 6.15, 0.6, HEX.ink);
    txt(s, [{ text: "Hubungannya: ", options: { bold: true } }, { text: "literasi keuangan adalah ilmu ekonomi yang dipraktikkan di dompetmu sendiri — memilih dengan uang yang terbatas." }],
      { x: 1.6, y: 6.05, w: 10.9, h: 0.8, fontSize: 16, valign: "middle" });
    s.addNotes("Jelaskan 3 aspek dengan contoh: TAHU = tahu apa itu bunga/inflasi; BISA = bisa bikin anggaran; MAU = benar-benar konsisten menjalankannya. Banyak orang TAHU tapi tidak MAU.\n(Catatan: definisi resmi OJK menyebut pengetahuan, keterampilan, dan keyakinan yang memengaruhi sikap & perilaku. \"Tahu–Bisa–Mau\" adalah versi sederhananya.)\nJembatani ke ekonomi: uang jajan kita terbatas, keinginan kita tidak — itulah inti ilmu ekonomi.");
  }

  // ============ 5. KELANGKAAN ============
  {
    const s = L("LIGHT", "Kelangkaan & 3 Masalah Pokok Ekonomi");
    kicker(s, "05 · KELANGKAAN (SCARCITY)");
    card(s, 0.6, 1.8, 12.13, 0.95, C.background2, undefined, false);
    await iconCircle(s, "FaHourglassHalf", HEX.white, 0.8, 1.94, 0.68, HEX.coral);
    txt(s, [{ text: "Kelangkaan (Scarcity): ", options: { bold: true } }, { text: "kondisi ketika kebutuhan manusia tidak terbatas, sedangkan sumber daya untuk memenuhinya terbatas." }],
      { x: 1.7, y: 1.8, w: 10.85, h: 0.95, fontSize: 16, valign: "middle" });
    txt(s, "Tiga masalah pokok ekonomi ternyata juga berlaku dalam kehidupan sehari-hari:", { x: 0.6, y: 2.95, w: 12, h: 0.35, fontSize: 15, color: C.text2, italic: true });
    const cols = [
      ["1 · WHAT", "Apa yang diproduksi?", "Barang atau jasa apa yang akan diproduksi?", "Apa yang ingin kamu beli bulan ini?", HEX.violet],
      ["2 · HOW", "Bagaimana cara memproduksinya?", "Cara dan teknologi apa yang digunakan?", "Bayar tunai, menabung dulu, atau cicilan?", HEX.coral],
      ["3 · FOR WHOM", "Untuk siapa diproduksi?", "Siapa yang akan menikmati hasil produksi?", "Untuk diri sendiri, keluarga, teman, atau masa depan?", HEX.teal],
    ];
    for (let i = 0; i < 3; i++) {
      const x = 0.6 + i * 4.125, y = 3.45, w = 3.88;
      card(s, x, y, w, 3.4);
      kicker(s, cols[i][0], { x: x + 0.3, y: y + 0.28, fill: cols[i][4] });
      txt(s, cols[i][1], { x: x + 0.3, y: y + 0.72, w: w - 0.6, h: 0.7, fontSize: 16, bold: true });
      await iconCircle(s, "FaLandmark", HEX.ink, x + 0.3, y + 1.6, 0.5, HEX.lav);
      txt(s, [{ text: "Versi negara", options: { bold: true, color: C.text2, fontSize: 12, breakLine: true } }, { text: cols[i][2] }], { x: x + 0.95, y: y + 1.52, w: w - 1.2, h: 0.85, fontSize: 14 });
      await iconCircle(s, "FaWallet", HEX.ink, x + 0.3, y + 2.5, 0.5, HEX.lime);
      txt(s, [{ text: "Versi uang jajan", options: { bold: true, color: C.text2, fontSize: 12, breakLine: true } }, { text: cols[i][3], options: { bold: true } }], { x: x + 0.95, y: y + 2.42, w: w - 1.2, h: 0.9, fontSize: 14 });
    }
    s.addNotes("Ajak peserta menjawab versi uang jajan masing-masing: \"Bulan ini kamu mau beli apa? Bayarnya gimana? Buat siapa?\" Tekankan: negara dan remaja menghadapi masalah yang sama — sumber daya terbatas, jadi harus memilih.");
  }

  // ============ 6. GAME NEEDS OR WANTS ============
  sec("Perilaku & Pilihan");
  {
    const s = L("LIGHT", "Game: Needs or Wants?");
    kicker(s, "06 · KEBUTUHAN & SKALA PRIORITAS");
    card(s, 0.6, 1.8, 4.1, 5.05);
    txt(s, "Kebutuhan menurut intensitasnya", { x: 0.85, y: 1.98, w: 3.6, h: 0.4, fontSize: 15, bold: true });
    const k = [["P", "Primer", "Kebutuhan utama yang harus dipenuhi.", HEX.violet, HEX.white], ["S", "Sekunder", "Pelengkap setelah kebutuhan primer terpenuhi.", HEX.sun, HEX.ink], ["T", "Tersier", "Kebutuhan mewah / berkaitan dengan gengsi.", HEX.coral, HEX.white]];
    k.forEach((r, i) => {
      const y = 2.55 + i * 0.95;
      s.addText(r[0], { shape: pres.shapes.OVAL, x: 0.85, y, w: 0.55, h: 0.55, fill: { color: r[3] }, line: { type: "none" }, color: r[4], fontSize: 16, bold: true, fontFace: HEAD, align: "center", valign: "middle", margin: 0, isTextBox: true });
      txt(s, [{ text: r[1], options: { bold: true, breakLine: true } }, { text: r[2], options: { color: C.text2 } }], { x: 1.55, y: y - 0.06, w: 3.0, h: 0.85, fontSize: 14 });
    });
    card(s, 0.85, 5.45, 3.6, 1.2, C.background2, undefined, false);
    txt(s, [{ text: "Needs", options: { bold: true } }, { text: " = wajib dipenuhi (umumnya primer). " }, { text: "Wants", options: { bold: true } }, { text: " = bisa ditunda (sering sekunder/tersier)." }],
      { x: 1.0, y: 5.5, w: 3.3, h: 1.1, fontSize: 14, valign: "middle" });
    const g = [["Ongkos ke sekolah", "FaBus", "NEEDS"], ["Boba setiap pulang sekolah", "FaMugHot", "WANTS"], ["Kuota internet untuk tugas", "FaWifi", "NEEDS"],
      ["Sepatu baru, padahal yang lama masih bagus", "FaShoePrints", "WANTS"], ["Top-up game", "FaGamepad", "WANTS"], ["Makan siang", "FaUtensils", "NEEDS"]];
    for (let i = 0; i < 6; i++) {
      const col = i % 3, row = Math.floor(i / 3);
      const x = 4.95 + col * 2.665, y = 1.8 + row * 2.6, w = 2.45, h = 2.4;
      card(s, x, y, w, h);
      txt(s, String(i + 1), { x: x + 0.2, y: y + 0.15, w: 0.4, h: 0.35, fontSize: 13, bold: true, color: C.text2 });
      await iconCircle(s, g[i][1], HEX.ink, x + (w - 0.75) / 2, y + 0.2, 0.75, HEX.lav);
      txt(s, g[i][0], { x: x + 0.15, y: y + 1.0, w: w - 0.3, h: 0.75, fontSize: 14, bold: true, align: "center", valign: "middle" });
      s.addText("Needs atau Wants?", { shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.2, x: x + 0.2, y: y + 1.8, w: w - 0.4, h: 0.42, fill: { color: C.background1 }, line: { color: HEX.softViolet, width: 1, dashType: "dash" }, color: C.text2, fontSize: 12, italic: true, align: "center", valign: "middle", margin: 0, isTextBox: true });
      const need = g[i][2] === "NEEDS";
      s.addText(need ? "✓ NEEDS" : "✕ WANTS", { shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.2, x: x + 0.2, y: y + 1.8, w: w - 0.4, h: 0.42,
        fill: { color: need ? HEX.lime : HEX.coral }, line: { type: "none" }, color: need ? HEX.ink : HEX.white, fontSize: 15, bold: true, fontFace: HEAD, align: "center", valign: "middle", margin: 0, isTextBox: true, objectName: `REV_${i + 1}_a` });
    }
    s.addNotes("INTERAKTIF: bacakan item satu per satu, minta peserta menjawab serentak (\"NEEDS!\" / \"WANTS!\") atau angkat tangan kanan = Needs, kiri = Wants. Klik untuk membuka jawaban kartu 1 → 6.\nKunci: 1 Ongkos = NEEDS · 2 Boba tiap hari = WANTS · 3 Kuota untuk tugas = NEEDS · 4 Sepatu baru padahal masih bagus = WANTS · 5 Top-up game = WANTS · 6 Makan siang = NEEDS.\nDiskusi: kuota bisa jadi WANTS kalau dipakai untuk scroll/streaming berlebihan; kategori bergantung pada KONTEKS dan JUMLAH. Hubungkan: Needs ≈ primer; Wants bisa sekunder atau tersier.");
  }

  // ============ 7. BIAYA PELUANG ============
  {
    const s = L("DARK", "Setiap Pilihan Punya Konsekuensi!");
    kicker(s, "07 · BIAYA PELUANG & PRINSIP EKONOMI", { fill: C.accent2, color: C.text1 });
    s.addText("Rp150.000", { shape: pres.shapes.OVAL, x: 2.45, y: 1.85, w: 1.9, h: 1.9, fill: { color: HEX.sun }, line: { type: "none" }, color: C.text1, fontSize: 18, bold: true, fontFace: HEAD, align: "center", valign: "middle", margin: 0, isTextBox: true });
    s.addShape(pres.shapes.LINE, { x: 2.05, y: 3.6, w: 0.75, h: 0.55, flipH: true, line: { color: HEX.lavText, width: 2, dashType: "dash", endArrowType: "triangle" } });
    s.addShape(pres.shapes.LINE, { x: 4.0, y: 3.6, w: 0.75, h: 0.55, line: { color: HEX.lavText, width: 2, dashType: "dash", endArrowType: "triangle" } });
    card(s, 0.6, 4.2, 2.95, 1.55, HEX.coral, undefined, false);
    await iconCircle(s, "FaGamepad", HEX.coral, 0.8, 4.4, 0.6, HEX.white);
    txt(s, [{ text: "Pilihan A", options: { fontSize: 12, breakLine: true } }, { text: "Skin game", options: { bold: true, fontSize: 17 } }], { x: 1.5, y: 4.35, w: 1.95, h: 1.25, color: C.background1, valign: "middle" });
    card(s, 3.75, 4.2, 2.95, 1.55, HEX.lime, undefined, false);
    await iconCircle(s, "FaPiggyBank", HEX.lime, 3.95, 4.4, 0.6, HEX.ink);
    txt(s, [{ text: "Pilihan B", options: { fontSize: 12, breakLine: true } }, { text: "Tabungan / modal usaha", options: { bold: true, fontSize: 16 } }], { x: 4.65, y: 4.35, w: 1.95, h: 1.25, color: C.text1, valign: "middle" });
    txt(s, "Pilih satu = mengorbankan yang lain.", { x: 0.6, y: 5.85, w: 6.1, h: 0.35, fontSize: 14, italic: true, color: HEX.lavText, align: "center" });
    card(s, 7.2, 1.85, 5.53, 2.45, HEX.night, undefined, false);
    txt(s, "Biaya Peluang (Opportunity Cost)", { x: 7.5, y: 2.05, w: 5, h: 0.4, fontSize: 18, bold: true, color: C.accent2 });
    txt(s, [{ text: "Nilai dari alternatif terbaik yang harus dikorbankan ketika kita memilih sesuatu.", options: { breakLine: true } },
      { text: "Contoh: membeli skin game Rp150.000 berarti mengorbankan kesempatan menambah tabungan atau modal usaha.", options: { color: HEX.lavText, fontSize: 14 } }],
      { x: 7.5, y: 2.5, w: 5.0, h: 1.7, fontSize: 15, color: C.background1, paraSpaceAfter: 6 });
    card(s, 7.2, 4.5, 5.53, 1.3, HEX.night, undefined, false);
    txt(s, [{ text: "Prinsip Ekonomi", options: { bold: true, color: HEX.sun, fontSize: 18, breakLine: true } }, { text: "Dengan pengorbanan tertentu, berusaha mendapatkan hasil yang maksimal." }],
      { x: 7.5, y: 4.62, w: 5.0, h: 1.1, fontSize: 15, color: C.background1 });
    card(s, 0.6, 6.25, 12.13, 0.65, C.accent2, undefined, false);
    txt(s, [{ text: "Refleksi:  ", options: { bold: false } }, { text: "“Kalau aku membeli ini, apa yang harus aku korbankan?”", options: { bold: true } }],
      { x: 0.9, y: 6.25, w: 11.6, h: 0.65, fontSize: 18, valign: "middle", align: "center" });
    s.addNotes("Tanya peserta: \"Kalau kamu punya Rp150.000, pilih A atau B?\" Tidak ada jawaban salah — yang penting sadar ada yang dikorbankan.\nBedakan: biaya peluang = nilai alternatif TERBAIK yang dilepas (bukan semua alternatif). Prinsip ekonomi: pengorbanan tertentu → hasil maksimal (atau hasil tertentu → pengorbanan minimal).");
  }

  // ============ 8. PERILAKU KONSUMEN ============
  {
    const s = L("LIGHT", "Konsumen Rasional atau Irasional?");
    kicker(s, "08 · PERILAKU KONSUMEN");
    const cols = [["RASIONAL", "FaCheck", HEX.lime, HEX.ink, ["Membeli berdasarkan kebutuhan & nilai guna.", "Menyesuaikan pengeluaran dengan kemampuan finansial.", "Membandingkan harga & kualitas sebelum membeli."]],
      ["IRASIONAL", "FaTimes", HEX.coral, HEX.white, ["Membeli karena FOMO / ikut-ikutan (bandwagon effect).", "Mudah tergoda diskon, flash sale & gratis ongkir.", "Merasa pengeluaran lebih ringan saat pakai e-wallet / paylater."]]];
    for (let i = 0; i < 2; i++) {
      const x = 0.6 + i * 4.05, c = cols[i];
      card(s, x, 1.8, 3.85, 5.05);
      await iconCircle(s, c[1], c[3], x + 0.3, 2.05, 0.7, c[2]);
      txt(s, [{ text: "Konsumen", options: { fontSize: 12, color: C.text2, breakLine: true } }, { text: c[0], options: { fontSize: 18, bold: true, fontFace: HEAD } }], { x: x + 1.15, y: 2.02, w: 2.5, h: 0.8, valign: "middle" });
      txt(s, c[4].map((t, j) => ({ text: t, options: { bullet: { indent: 16 }, breakLine: j < 2 } })), { x: x + 0.3, y: 3.05, w: 3.3, h: 2.5, fontSize: 15, paraSpaceAfter: 14 });
      card(s, x + 0.25, 5.55, 3.35, 1.05, i === 0 ? "F4FDD6" : HEX.coralTint, undefined, false);
      txt(s, [{ text: "Contoh: ", options: { bold: true } }, { text: i === 0 ? "bandingkan harga di 3 toko sebelum beli headset." : "checkout karena “Promo berakhir 2 jam lagi!”" }],
        { x: x + 0.4, y: 5.58, w: 3.05, h: 1.0, fontSize: 14, valign: "middle" });
    }
    card(s, 8.75, 1.8, 3.98, 5.05, C.text1);
    txt(s, "KENALAN DENGAN", { x: 9.05, y: 2.0, w: 3.4, h: 0.3, fontSize: 12, bold: true, color: C.accent2, charSpacing: 2 });
    txt(s, "Latte Factor", { x: 9.05, y: 2.3, w: 3.4, h: 0.5, fontSize: 24, bold: true, fontFace: HEAD, color: C.background1 });
    txt(s, "Pengeluaran kecil yang dilakukan berulang kali ternyata bisa menjadi besar.", { x: 9.05, y: 2.85, w: 3.45, h: 0.75, fontSize: 14, color: HEX.lavText });
    const flow = [["Rp15.000 / hari", 17, HEX.white], ["× 30 hari", 13, HEX.lavText], ["Rp450.000 / bulan", 20, HEX.sun], ["× 12 bulan", 13, HEX.lavText], ["Rp5.400.000 / tahun", 21, HEX.lime]];
    let y = 3.75;
    flow.forEach(([t, fs, col]) => {
      const h = fs > 14 ? 0.5 : 0.32;
      txt(s, t, { x: 9.05, y, w: 3.5, h, fontSize: fs, bold: fs > 14, fontFace: fs > 14 ? HEAD : undefined, color: col, valign: "middle" });
      y += h + 0.06;
    });
    s.addNotes("Minta peserta menyebut contoh FOMO yang mereka alami (barang viral, tren jajanan). Jelaskan bandwagon effect = beli karena orang lain beli.\nLatte factor: Rp15.000/hari (boba, jajan, ongkir) × 30 = Rp450.000/bulan × 12 = Rp5.400.000/tahun. Tanya: \"Rp5,4 juta bisa buat apa?\" (HP baru, modal usaha kecil, dll).");
  }

  // ============ 9. RUMUS ============
  sec("Praktik Mengatur Uang");
  {
    const s = L("LIGHT", "Dua Rumus Membagi Uang Jajan");
    kicker(s, "09 · CARA MEMBAGI UANG JAJAN");
    const charts = [["Rumus 50-30-20", ["Needs", "Wants", "Tabungan & modal"], [50, 30, 20], [HEX.violet, HEX.coral, HEX.lime]],
      ["Rumus 40-30-20-10", ["Needs", "Wants", "Tabungan & modal", "Sosial"], [40, 30, 20, 10], [HEX.violet, HEX.coral, HEX.lime, HEX.sun]]];
    charts.forEach(([t, labels, values, colors], i) => {
      const x = 0.6 + i * 4.2;
      card(s, x, 1.8, 4.0, 3.85);
      txt(s, t, { x: x + 0.3, y: 1.95, w: 3.4, h: 0.45, fontSize: 18, bold: true, fontFace: HEAD, align: "center" });
      s.addChart(pres.charts.DOUGHNUT, [{ name: t, labels, values }], {
        x: x + 0.3, y: 2.45, w: 3.4, h: 3.1, holeSize: 52, chartColors: colors, showLegend: false,
        showPercent: true, showValue: false, dataLabelColor: HEX.ink, dataLabelFontSize: 13, dataLabelFontBold: true, dataLabelFontFace: "+mn-lt", dataLabelPosition: "bestFit",
        objectName: "chart_" + i, altText: t,
      });
    });
    const legend = [["Needs (kebutuhan)", HEX.violet], ["Wants (keinginan)", HEX.coral], ["Tabungan & modal usaha", HEX.lime], ["Sosial (sedekah, kas, dll.)", HEX.sun]];
    legend.forEach(([t, col], i) => {
      const x = 0.6 + (i % 2) * 4.2, yy = 5.85 + Math.floor(i / 2) * 0.48;
      s.addShape(pres.shapes.OVAL, { x, y: yy + 0.08, w: 0.26, h: 0.26, fill: { color: col }, line: { type: "none" } });
      txt(s, t, { x: x + 0.38, y: yy, w: 3.6, h: 0.42, fontSize: 14, valign: "middle" });
    });
    card(s, 9.05, 1.8, 3.68, 5.05, C.text1);
    txt(s, "TIPS PENTING", { x: 9.3, y: 2.0, w: 3.2, h: 0.3, fontSize: 12, bold: true, color: C.accent2, charSpacing: 2 });
    txt(s, "Nabung di Awal, Bukan dari Sisa!", { x: 9.3, y: 2.3, w: 3.25, h: 1.0, fontSize: 19, bold: true, fontFace: HEAD, color: C.background1 });
    card(s, 9.3, 3.45, 3.2, 1.45, HEX.lime, undefined, false);
    txt(s, [{ text: "✓ BENAR", options: { bold: true, fontSize: 12, breakLine: true } }, { text: "Uang jajan − Tabungan = Uang yang bisa dibelanjakan", options: { bold: true } }],
      { x: 9.45, y: 3.5, w: 2.95, h: 1.35, fontSize: 15, color: C.text1, valign: "middle" });
    card(s, 9.3, 5.15, 3.2, 1.45, HEX.night, undefined, false);
    txt(s, [{ text: "✕ BUKAN", options: { bold: true, fontSize: 12, color: HEX.coral, breakLine: true } }, { text: "Uang jajan − Belanja = Sisa untuk ditabung", options: { strike: "sngStrike" } }],
      { x: 9.45, y: 5.2, w: 2.95, h: 1.35, fontSize: 15, color: HEX.lavText, valign: "middle" });
    s.addNotes("Rumus 50-30-20 (populer dari Elizabeth Warren) dan versi 40-30-20-10 yang menambahkan pos sosial. Untuk pelajar yang ongkos & makan sudah ditanggung orang tua, porsi Needs bisa lebih kecil dan tabungan bisa lebih besar — rumus adalah panduan, bukan aturan kaku.\nTekankan 'pay yourself first': tabungan disisihkan DI AWAL saat uang jajan diterima, bukan dari sisa.\n(Sengaja tidak menampilkan contoh nominal Rp500.000 agar soal kuis no. 1 tetap menantang.)");
  }

  // ============ 10. PRAKTIK ============
  {
    const s = L("LIGHT", "Kegiatan: Atur Uang Jajanku!");
    kicker(s, "10 · PRAKTIK MENGATUR UANG");
    txt(s, "Saatnya praktik mengelola uang jajan lewat file Excel yang sudah disediakan.", { x: 0.6, y: 1.6, w: 7.8, h: 0.4, fontSize: 15, color: C.text2 });
    const steps = [
      [["Buka file ", 0], ["Atur Uang Jajanku", 1], [" lewat QR code / link.", 0]],
      [["Masuk ke tab ", 0], ["“Atur Uang Jajanku”", 1], [".", 0]],
      [["Isi nama & uang jajan ", 0], ["per bulan", 1], [". Uang harian? × jumlah hari sekolah.", 0]],
      [["Pilih rumus:\n", 0], ["50-30-20", 1], [" atau ", 0], ["40-30-20-10", 1]],
      [["Rencanakan pengeluaran sebulan: nama, ", 0], ["kategori", 1], [", nominal.", 0]],
      [["Cek kolom ", 0], ["Status", 1], [": sudah sesuai batas anggaran?", 0]],
      [["Sesuaikan nominal sampai ", 0], ["target tabungan tercapai", 1], [".", 0]],
      [["Bonus: ", 1], ["isi impianmu & lihat berapa lama untuk mencapainya.", 0]],
    ];
    steps.forEach((st, i) => {
      const col = Math.floor(i / 4), row = i % 4;
      const x = 0.6 + col * 3.97, y = 2.15 + row * 1.05;
      card(s, x, y, 3.8, 0.92);
      s.addText(String(i + 1), { shape: pres.shapes.OVAL, x: x + 0.18, y: y + 0.21, w: 0.5, h: 0.5, fill: { color: i === 7 ? HEX.sun : HEX.violet }, line: { type: "none" }, color: i === 7 ? HEX.ink : HEX.white, fontSize: 14, bold: true, fontFace: HEAD, align: "center", valign: "middle", margin: 0, isTextBox: true });
      txt(s, st.map(([t, b]) => ({ text: t, options: { bold: !!b } })), { x: x + 0.82, y: y + 0.06, w: 2.88, h: 0.8, fontSize: 14, valign: "middle" });
    });
    card(s, 0.6, 6.4, 7.77, 0.5, "FFF6D6", undefined, false);
    txt(s, [{ text: "Catatan: ", options: { bold: true } }, { text: "isi hanya sel kuning & perhatikan indikator warna status anggaran." }],
      { x: 0.8, y: 6.4, w: 7.45, h: 0.5, fontSize: 14, valign: "middle" });
    card(s, 8.75, 1.6, 3.98, 5.3);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 9.09, y: 1.9, w: 3.3, h: 3.3, rectRadius: 0.15, fill: { color: C.background2 }, line: { color: HEX.violet, width: 1.5, dashType: "dash" }, objectName: "QR_PLACEHOLDER" });
    s.addImage({ data: await I("FaQrcode", HEX.softViolet), x: 10.29, y: 2.6, w: 0.9, h: 0.9, altText: "QR placeholder icon" });
    txt(s, "TEMPEL QR CODE DI SINI", { x: 9.09, y: 3.65, w: 3.3, h: 0.4, fontSize: 13, bold: true, color: C.accent1, align: "center" });
    txt(s, "(hapus kotak ini setelah QR dimasukkan)", { x: 9.09, y: 4.05, w: 3.3, h: 0.35, fontSize: 11, color: C.text2, align: "center", italic: true });
    txt(s, "Scan untuk membuka file", { x: 9.0, y: 5.4, w: 3.5, h: 0.4, fontSize: 16, bold: true, align: "center" });
    txt(s, "Link: ……………………………", { x: 9.0, y: 5.9, w: 3.5, h: 0.4, fontSize: 14, color: C.text2, align: "center" });
    s.addNotes("AKTIVITAS ±15 menit. Pastikan link sudah bisa diakses publik (Google Sheets: 'Siapa saja yang memiliki link' + minta peserta 'Buat salinan' agar tidak saling menimpa). Tempel QR di kotak kanan dan tulis link pendek di bawahnya.\nKeliling bantu peserta; yang uang jajannya harian, kalikan dengan jumlah hari sekolah sebulan (±20–22 hari).");
  }

  // ============ 11. EVALUASI ============
  {
    const s = L("DARK", "Sudah Berhasil Mengatur Uang Jajanmu?");
    kicker(s, "11 · EVALUASI HASIL KEGIATAN", { fill: C.accent2, color: C.text1 });
    txt(s, "Lihat hasil simulasimu, lalu kita bahas bareng.", { x: 0.6, y: 1.6, w: 8, h: 0.4, fontSize: 16, color: HEX.lavText });
    txt(s, "DISKUSI BERSAMA", { x: 0.6, y: 2.2, w: 5, h: 0.3, fontSize: 13, bold: true, color: C.accent2, charSpacing: 2 });
    const d = ["Siapa yang pengeluaran Wants-nya melebihi batas?", "Siapa yang berhasil mencapai target tabungan pada percobaan pertama?", "Pos pengeluaran mana yang paling sulit dikurangi?"];
    for (let i = 0; i < 3; i++) {
      const y = 2.6 + i * 1.18;
      card(s, 0.6, y, 6.1, 1.0, HEX.night, undefined, false);
      await iconCircle(s, "FaHandPaper", HEX.ink, 0.8, y + 0.2, 0.6, HEX.sun);
      txt(s, d[i], { x: 1.6, y, w: 4.95, h: 1.0, fontSize: 16, color: C.background1, valign: "middle" });
    }
    txt(s, "REFLEKSI", { x: 7.1, y: 2.2, w: 5, h: 0.3, fontSize: 13, bold: true, color: C.accent2, charSpacing: 2 });
    const r = ["Jika uang jajanmu berkurang 20%, pengeluaran apa yang akan kamu potong terlebih dahulu?", "Apa biaya peluang dari pengeluaran Wants terbesarmu?"];
    r.forEach((q, i) => {
      const y = 2.6 + i * 1.78;
      card(s, 7.1, y, 5.63, 1.6);
      txt(s, String(i + 1), { x: 7.35, y: y + 0.15, w: 0.6, h: 1.3, fontSize: 36, bold: true, fontFace: HEAD, color: C.accent1, valign: "middle" });
      txt(s, q, { x: 8.05, y: y + 0.12, w: 4.5, h: 1.36, fontSize: 16, valign: "middle" });
    });
    txt(s, "Nggak ada jawaban salah — yang penting kamu tahu ke mana uangmu pergi.", { x: 0.6, y: 6.35, w: 11.5, h: 0.4, fontSize: 16, italic: true, color: C.accent2 });
    s.addNotes("Minta angkat tangan untuk tiap pertanyaan diskusi, lalu pilih 1–2 peserta untuk bercerita. Refleksi bisa ditulis di catatan/kolom Excel. Kaitkan jawaban no. 2 dengan konsep biaya peluang di slide 7.");
  }

  // ============ 12. INFLASI ============
  sec("Uang, Inflasi & Bunga");
  {
    const s = L("LIGHT", "Uang Bisa Berubah Nilainya!");
    kicker(s, "12 · FUNGSI UANG & INFLASI");
    txt(s, "Tiga fungsi utama uang", { x: 0.6, y: 1.8, w: 4.3, h: 0.4, fontSize: 17, bold: true });
    const f = [["Alat tukar", "Dipakai untuk membeli barang & jasa.", "FaExchangeAlt", HEX.violet, HEX.white], ["Satuan hitung", "Untuk mengukur & membandingkan harga.", "FaCalculator", HEX.coral, HEX.white], ["Penyimpan nilai", "Bisa disimpan untuk dipakai nanti.", "FaPiggyBank", HEX.lime, HEX.ink]];
    for (let i = 0; i < 3; i++) {
      const y = 2.35 + i * 1.5;
      card(s, 0.6, y, 4.3, 1.3);
      await iconCircle(s, f[i][2], f[i][4], 0.8, y + 0.3, 0.7, f[i][3]);
      txt(s, [{ text: `${i + 1}. ${f[i][0]}`, options: { bold: true, fontSize: 17, breakLine: true } }, { text: f[i][1], options: { color: C.text2 } }], { x: 1.7, y: y + 0.1, w: 3.05, h: 1.1, fontSize: 14, valign: "middle" });
    }
    card(s, 5.2, 1.8, 7.53, 5.05);
    txt(s, "Apa itu inflasi?", { x: 5.5, y: 1.98, w: 7, h: 0.45, fontSize: 20, bold: true, fontFace: HEAD, color: C.accent1 });
    txt(s, "Kenaikan harga barang dan jasa secara umum dan terus-menerus, sehingga daya beli uang menurun.", { x: 5.5, y: 2.45, w: 7.0, h: 0.7, fontSize: 16 });
    s.addChart(pres.charts.BAR, [{ name: "Daya beli", labels: ["Hari ini", "10 tahun lagi"], values: [100, 74] }], {
      x: 5.4, y: 3.2, w: 3.9, h: 3.5, barDir: "col", barGapWidthPct: 55, chartColors: [HEX.violet, HEX.coral],
      showTitle: true, title: "Daya beli Rp100.000 (inflasi 3%/tahun)", titleFontSize: 12, titleColor: HEX.ink, titleFontFace: "+mn-lt",
      showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: '"Rp"0"rb"', dataLabelFontSize: 13, dataLabelFontBold: true, dataLabelColor: HEX.ink, dataLabelFontFace: "+mn-lt",
      valAxisHidden: true, valAxisMinVal: 0, valAxisMaxVal: 120, valGridLine: { style: "none" }, catGridLine: { style: "none" },
      catAxisLabelColor: HEX.muted, catAxisLabelFontSize: 12, catAxisLabelFontFace: "+mn-lt", catAxisLineShow: false, showLegend: false,
      objectName: "chart_inflasi", altText: "Daya beli Rp100.000 turun menjadi sekitar Rp74.000 dalam 10 tahun dengan inflasi 3%",
    });
    card(s, 9.5, 3.4, 3.0, 1.55, C.background2, undefined, false);
    txt(s, [{ text: "Artinya: ", options: { bold: true } }, { text: "dengan inflasi 3%/tahun, Rp100.000 hari ini daya belinya ≈ Rp74.000 dalam 10 tahun." }], { x: 9.65, y: 3.45, w: 2.75, h: 1.45, fontSize: 14, valign: "middle" });
    card(s, 9.5, 5.1, 3.0, 1.55, HEX.sun, undefined, false);
    txt(s, [{ text: "Contoh dekat: ", options: { bold: true } }, { text: "boba Rp20.000 hari ini bisa jadi ±Rp26.900 dalam 10 tahun." }], { x: 9.65, y: 5.15, w: 2.75, h: 1.45, fontSize: 14, valign: "middle" });
    s.addNotes("Perhitungan: 100.000 ÷ (1,03)^10 ≈ Rp74.400 → dibulatkan ±Rp74.000. Boba: 20.000 × (1,03)^10 ≈ Rp26.880.\nPesan: uang yang didiamkan saja nilainya tergerus inflasi — karena itu kita perlu menabung di tempat yang memberi imbal hasil (slide berikutnya).");
  }

  // ============ 13. BUNGA ============
  {
    const s = L("LIGHT", "Kenapa Nabung Lebih Awal Lebih Untung?");
    kicker(s, "13 · BUNGA TUNGGAL & BUNGA MAJEMUK");
    txt(s, "Simulasi Rp1.000.000 disimpan 10 tahun, bunga 6% per tahun", { x: 0.6, y: 1.7, w: 5.7, h: 0.4, fontSize: 14, color: C.text2, italic: true });
    const b = [["Bunga Tunggal", "Bunga dihitung dari modal awal saja.", "Rp1.600.000", HEX.lav, HEX.violet], ["Bunga Majemuk", "Bunga dihitung dari modal awal + bunga yang sudah diperoleh sebelumnya.", "±Rp1.790.000", HEX.lime, HEX.ink]];
    b.forEach((r, i) => {
      const y = 2.2 + i * 2.1;
      card(s, 0.6, y, 5.65, 1.9);
      txt(s, r[0], { x: 0.9, y: y + 0.2, w: 5, h: 0.45, fontSize: 19, bold: true, fontFace: HEAD });
      txt(s, r[1], { x: 0.9, y: y + 0.68, w: 2.9, h: 1.05, fontSize: 14, color: C.text2 });
      s.addText([{ text: "Hasil akhir", options: { fontSize: 11, breakLine: true } }, { text: r[2], options: { fontSize: 18, bold: true, fontFace: HEAD } }], {
        shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.15, x: 3.85, y: y + 0.72, w: 2.2, h: 0.95, fill: { color: r[3] }, color: r[4], align: "center", valign: "middle", margin: 0, isTextBox: true });
    });
    card(s, 6.55, 1.7, 6.18, 4.75);
    txt(s, "Mulai lebih awal, hasilnya bisa lebih besar!", { x: 6.85, y: 1.85, w: 5.7, h: 0.4, fontSize: 17, bold: true });
    txt(s, "Nabung Rp100.000 setiap bulan sampai usia 46 tahun", { x: 6.85, y: 2.25, w: 5.7, h: 0.35, fontSize: 14, color: C.text2 });
    s.addChart(pres.charts.BAR, [
      { name: "Total setoran", labels: ["Mulai usia 16", "Mulai usia 26"], values: [36, 24] },
      { name: "Hasil akhir", labels: ["Mulai usia 16", "Mulai usia 26"], values: [100.4, 46.2] },
    ], {
      x: 6.75, y: 2.6, w: 5.8, h: 3.05, barDir: "col", barGrouping: "clustered", barGapWidthPct: 60, chartColors: [HEX.softViolet, HEX.violet],
      showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: '"Rp"0" jt"', dataLabelFontSize: 12, dataLabelFontBold: true, dataLabelColor: HEX.ink, dataLabelFontFace: "+mn-lt",
      valAxisHidden: true, valAxisMinVal: 0, valAxisMaxVal: 120, valGridLine: { style: "none" }, catGridLine: { style: "none" },
      catAxisLabelColor: HEX.ink, catAxisLabelFontSize: 13, catAxisLabelFontFace: "+mn-lt", catAxisLineShow: false,
      showLegend: true, legendPos: "t", legendFontSize: 12, legendColor: HEX.muted, legendFontFace: "+mn-lt",
      objectName: "chart_bunga", altText: "Mulai nabung usia 16: setoran Rp36 juta jadi sekitar Rp100 juta; usia 26: setoran Rp24 juta jadi sekitar Rp46 juta",
    });
    txt(s, [{ text: "Telat 10 tahun: ", options: { bold: true } }, { text: "setoran cuma selisih Rp12 juta, tapi hasil akhirnya selisih ±Rp54 juta." }],
      { x: 6.85, y: 5.7, w: 5.7, h: 0.65, fontSize: 14, color: C.accent1, valign: "middle" });
    txt(s, "*Asumsi imbal hasil 6% per tahun (dihitung bulanan). Hasil simulasi bukan jaminan keuntungan.", { x: 0.6, y: 6.6, w: 11, h: 0.3, fontSize: 11, color: C.text2, italic: true });
    s.addNotes("Hitungan: tunggal 1.000.000 × (1 + 6% × 10) = 1.600.000. Majemuk 1.000.000 × 1,06^10 ≈ 1.790.848.\nNabung Rp100.000/bulan, bunga 6%/th dihitung bulanan: mulai 16 th (30 th = 360 bulan, setoran Rp36 jt) ≈ Rp100,4 jt; mulai 26 th (20 th = 240 bulan, setoran Rp24 jt) ≈ Rp46,2 jt.\nPesan: WAKTU adalah 'bahan bakar' bunga majemuk. Ingatkan bahwa tabungan biasa bunganya jauh di bawah 6%; 6% adalah asumsi ilustrasi (mis. instrumen investasi), bukan janji.");
  }

  // ============ 14. LEMBAGA & PINJOL ============
  sec("Waspada Finansial");
  {
    const s = L("LIGHT", "Kenali Lembaga Keuangan & Waspada Utang");
    kicker(s, "14 · LEMBAGA JASA KEUANGAN");
    txt(s, "Jenis lembaga jasa keuangan", { x: 0.6, y: 1.75, w: 5.6, h: 0.4, fontSize: 17, bold: true });
    const t = [["Bank", "FaUniversity", HEX.violet, HEX.white], ["Asuransi", "FaShieldAlt", HEX.teal, HEX.white], ["Pasar modal", "FaChartLine", HEX.coral, HEX.white], ["Fintech", "FaMobileAlt", HEX.sun, HEX.ink]];
    for (let i = 0; i < 4; i++) {
      const x = 0.6 + (i % 2) * 2.85, y = 2.25 + Math.floor(i / 2) * 1.45;
      card(s, x, y, 2.7, 1.28);
      await iconCircle(s, t[i][1], t[i][3], x + 0.22, y + 0.29, 0.7, t[i][2]);
      txt(s, t[i][0], { x: x + 1.1, y, w: 1.5, h: 1.28, fontSize: 16, bold: true, valign: "middle" });
    }
    txt(s, "Lembaga jasa keuangan di Indonesia diawasi OJK sesuai kewenangannya. Sistem pembayaran seperti e-wallet berizin & diawasi Bank Indonesia.", { x: 0.6, y: 5.25, w: 5.55, h: 0.85, fontSize: 14, color: C.text2 });
    s.addText([{ text: "Cek legalitas: ", options: { bold: false } }, { text: "ojk.go.id  ·  Kontak OJK 157", options: { bold: true } }], {
      shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.2, x: 0.6, y: 6.25, w: 5.55, h: 0.55, fill: { color: HEX.ink }, color: C.background1, fontSize: 15, align: "center", valign: "middle", margin: 0, isTextBox: true });
    card(s, 6.55, 1.75, 6.18, 5.1, HEX.coralTint);
    await iconCircle(s, "FaExclamationTriangle", HEX.white, 6.85, 2.0, 0.75, HEX.coral);
    txt(s, "Waspada Paylater & Pinjaman Online!", { x: 7.75, y: 2.0, w: 4.8, h: 0.75, fontSize: 18, bold: true, fontFace: HEAD, color: HEX.ink, valign: "middle" });
    txt(s, ["Bunga dan denda dapat menumpuk.", "Keterlambatan bayar tercatat dan memengaruhi riwayat kredit di SLIK OJK.", "Riwayat kredit buruk dapat mempersulit pengajuan pinjaman di masa depan (mis. KPR atau kredit usaha)."]
      .map((x, j) => ({ text: x, options: { bullet: { indent: 16 }, breakLine: j < 2 } })), { x: 6.9, y: 2.95, w: 5.6, h: 2.2, fontSize: 15, paraSpaceAfter: 10 });
    card(s, 6.85, 5.3, 5.6, 1.3, C.background1, undefined, false);
    txt(s, [{ text: "Fakta: ", options: { bold: true, color: HEX.coral } }, { text: "aturan OJK (SEOJK 19/2025) mensyaratkan peminjam pindar minimal berusia 18 tahun & berpenghasilan minimal Rp3 juta/bulan. Ditawari pinjaman saat masih di bawah umur? Patut dicurigai ilegal." }],
      { x: 7.05, y: 5.35, w: 5.25, h: 1.2, fontSize: 13, valign: "middle" });
    s.addNotes("Catatan koreksi: tidak semua 'fintech' diawasi OJK — fintech lending (pindar) diawasi OJK, sedangkan e-wallet/sistem pembayaran berizin dari Bank Indonesia. Lembaga lain yang juga diawasi OJK: pegadaian, dana pensiun, perusahaan pembiayaan (multifinance).\nSLIK OJK = Sistem Layanan Informasi Keuangan (dulu BI Checking).\nSEOJK 19/2025: batas usia minimal 18 th & penghasilan minimal Rp3 jt untuk penerima dana pindar — cek ulang detail terbaru di ojk.go.id sebelum presentasi.");
  }

  // ============ 15. 2L & TANDA BAHAYA ============
  {
    const s = L("LIGHT", "Cek Dulu dengan Prinsip 2L");
    kicker(s, "15 · HINDARI PENIPUAN");
    txt(s, "Gunakan prinsip 2L sebelum memilih produk keuangan:", { x: 0.6, y: 1.6, w: 7, h: 0.4, fontSize: 15, color: C.text2 });
    const l = [["LEGAL", "Pastikan lembaga atau produk memiliki izin dan pengawasan yang sesuai. Cek di ojk.go.id atau Kontak OJK 157.", HEX.violet, HEX.white, HEX.lavText],
      ["LOGIS", "Pastikan keuntungan yang ditawarkan masuk akal. Terlalu bagus untuk jadi kenyataan? Hampir pasti penipuan.", HEX.lime, HEX.ink, HEX.ink]];
    l.forEach((r, i) => {
      const y = 2.15 + i * 2.4;
      card(s, 0.6, y, 6.0, 2.2, r[2]);
      txt(s, "L", { x: 0.85, y: y + 0.2, w: 1.3, h: 1.8, fontSize: 96, bold: true, fontFace: HEAD, color: r[3], valign: "middle", align: "center" });
      txt(s, [{ text: r[0], options: { fontSize: 22, bold: true, fontFace: HEAD, color: r[3], breakLine: true } }, { text: r[1], options: { color: r[3] } }],
        { x: 2.3, y: y + 0.25, w: 4.1, h: 1.7, fontSize: 15, valign: "middle" });
    });
    card(s, 6.95, 2.15, 5.78, 4.6, C.text1);
    txt(s, "KENALI TANDA BAHAYA", { x: 7.25, y: 2.35, w: 5, h: 0.35, fontSize: 14, bold: true, color: HEX.coral, charSpacing: 2 });
    const d = ["Menjanjikan keuntungan tetap dan sangat tinggi.", "Mengajak orang lain dengan iming-iming bonus.", "Mendesak untuk segera melakukan transfer.", "Judi online yang disamarkan sebagai permainan atau investasi."];
    for (let i = 0; i < 4; i++) {
      const y = 2.9 + i * 0.93;
      await iconCircle(s, "FaExclamationTriangle", HEX.ink, 7.25, y + 0.08, 0.6, HEX.coral);
      txt(s, d[i], { x: 8.05, y, w: 4.5, h: 0.78, fontSize: 15, color: C.background1, valign: "middle" });
    }
    s.addNotes("2L adalah prinsip dari OJK: LEGAL (berizin & diawasi) dan LOGIS (imbal hasil masuk akal). Contoh: 'untung 5% per hari' = ±1.800% per tahun → tidak logis.\nKalau menemukan investasi/pinjol mencurigakan: laporkan ke Kontak OJK 157 atau Satgas PASTI. Tekankan bahaya judi online yang menyamar sebagai game top-up atau 'investasi'.");
  }

  // ============ 16. KUIS ============
  sec("Kuis & Penutup");
  {
    const s = L("DARK", "Seberapa Paham Kamu?");
    kicker(s, "16 · KUIS KILAT", { fill: C.accent2, color: C.text1 });
    txt(s, "Jawab dulu, lalu klik untuk membuka jawaban satu per satu.", { x: 0.6, y: 1.6, w: 9, h: 0.4, fontSize: 16, color: HEX.lavText });
    const q = [["Uang jajanmu Rp500.000 dan kamu memakai rumus 50-30-20. Berapa yang harus ditabung?", "Rp100.000"],
      ["Kenaikan harga barang secara umum dan terus-menerus disebut apa?", "Inflasi"],
      ["Membeli skin game berarti mengorbankan kesempatan menambah tabungan. Apa istilah ekonominya?", "Biaya Peluang (Opportunity Cost)"],
      ["Ada aplikasi investasi yang menjanjikan untung 5% setiap hari. Prinsip apa yang dipakai untuk mengeceknya?", "2L — Legal & Logis"]];
    q.forEach(([qq, a], i) => {
      const x = 0.6 + (i % 2) * 6.17, y = 2.2 + Math.floor(i / 2) * 2.4, w = 5.96;
      card(s, x, y, w, 2.2);
      s.addText(String(i + 1), { shape: pres.shapes.OVAL, x: x + 0.25, y: y + 0.25, w: 0.6, h: 0.6, fill: { color: HEX.violet }, line: { type: "none" }, color: C.background1, fontSize: 18, bold: true, fontFace: HEAD, align: "center", valign: "middle", margin: 0, isTextBox: true });
      txt(s, qq, { x: x + 1.05, y: y + 0.2, w: w - 1.3, h: 1.15, fontSize: 15, bold: true, valign: "middle" });
      s.addText("?  Klik untuk lihat jawaban", { shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.2, x: x + 1.05, y: y + 1.5, w: w - 1.3, h: 0.5, fill: { color: C.background2 }, line: { color: HEX.softViolet, width: 1, dashType: "dash" }, color: C.text2, fontSize: 13, italic: true, align: "center", valign: "middle", margin: 0, isTextBox: true });
      s.addText([{ text: "Jawaban:  ", options: { bold: false } }, { text: a, options: { bold: true } }], {
        shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.2, x: x + 1.05, y: y + 1.5, w: w - 1.3, h: 0.5, fill: { color: HEX.lime }, line: { type: "none" }, color: C.text1, fontSize: 16, align: "center", valign: "middle", margin: 0, isTextBox: true, objectName: `REV_${i + 1}_a` });
    });
    s.addNotes("INTERAKTIF: bacakan soal, beri 10–15 detik, minta peserta menjawab (angkat tangan / serentak), lalu KLIK untuk membuka jawaban 1 → 4.\nPembahasan: (1) 20% × Rp500.000 = Rp100.000. (2) Inflasi. (3) Biaya peluang. (4) 2L: 5% per hari ≈ 1.800%/tahun — tidak logis, dan cek legalitas di OJK.\nOpsional: beri hadiah kecil untuk penjawab tercepat.");
  }

  // ============ 17. CLOSING ============
  {
    const s = pres.addSlide({ masterName: "DARK_FREE", sectionTitle: SEC });
    kicker(s, "17 · PENUTUP", { x: 0.8, y: 0.7, fill: C.accent2, color: C.text1 });
    txt(s, [{ text: "Kelola Uang Pribadi Dulu,", options: { color: C.background1, breakLine: true } }, { text: "Baru Kelola Uang Bisnis!", options: { color: C.accent2 } }],
      { x: 0.8, y: 1.2, w: 8.6, h: 1.75, fontSize: 36, bold: true, fontFace: HEAD, valign: "middle" });
    await iconCircle(s, "FaSeedling", HEX.ink, 10.35, 0.75, 2.1, HEX.lime);
    txt(s, "TANTANGAN 7 HARI", { x: 0.8, y: 3.3, w: 6, h: 0.35, fontSize: 14, bold: true, color: C.accent2, charSpacing: 2 });
    const c = [["HARI 1", "Sisihkan uang tabungan di hari pertama.", "FaPiggyBank", HEX.lime, HEX.ink], ["SETIAP HARI", "Catat seluruh pengeluaranmu.", "FaPen", HEX.sun, HEX.ink], ["HARI KE-7", "Evaluasi kembali pengeluaranmu.", "FaCalendarCheck", HEX.coral, HEX.white]];
    for (let i = 0; i < 3; i++) {
      const x = 0.8 + i * 4.0;
      card(s, x, 3.8, 3.75, 1.9, HEX.night, undefined, false);
      await iconCircle(s, c[i][2], c[i][4], x + 0.25, 4.05, 0.75, c[i][3]);
      txt(s, c[i][0], { x: x + 1.15, y: 4.05, w: 2.4, h: 0.4, fontSize: 13, bold: true, color: c[i][3], charSpacing: 1 });
      txt(s, c[i][1], { x: x + 1.15, y: 4.45, w: 2.45, h: 1.1, fontSize: 16, color: C.background1 });
      if (i < 2) s.addImage({ data: await I("FaArrowRight", HEX.lavText), x: x + 3.79, y: 4.6, w: 0.18, h: 0.18, altText: "arrow" });
    }
    txt(s, "Mulai dari kebiasaan kecil, bangun masa depan finansial yang lebih baik!", { x: 0.8, y: 6.15, w: 8.6, h: 0.5, fontSize: 18, italic: true, bold: true, color: C.accent2 });
    txt(s, "Terima kasih · Ada pertanyaan?", { x: 9.0, y: 6.15, w: 3.45, h: 0.5, fontSize: 15, bold: true, color: C.background1, align: "right" });
    s.addNotes("Urutan tantangan disusun kronologis: Hari 1 sisihkan tabungan (nabung di awal), setiap hari catat pengeluaran, hari ke-7 evaluasi.\nJembatan ke sesi berikutnya: kebiasaan mengelola uang pribadi adalah fondasi sebelum mengelola uang usaha (pisahkan uang pribadi & uang bisnis). Buka sesi tanya jawab.");
  }

  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
})().catch((e) => { console.error(e); process.exit(1); });
