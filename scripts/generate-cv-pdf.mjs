// Generates ATS-friendly CV PDFs (EN + ES) with no dependencies.
// Text is encoded as WinAnsi (Latin-1 range), so accents and "ñ" render correctly.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { content } from "../src/data/content.js";
import { site } from "../src/data/site.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outputDir = path.resolve(__dirname, "../public/assets/cv");

const pageWidth = 612;
const pageHeight = 792;
const margin = 52;
const contentWidth = pageWidth - margin * 2;

const INK = [0.06, 0.07, 0.1];
const BODY = [0.22, 0.25, 0.3];
const SOFT = [0.38, 0.43, 0.49];
const ACCENT = [0.04, 0.48, 0.27];

// Map typographic characters to Latin-1 safe ones; anything else becomes "?".
const toLatin1 = (value) =>
  String(value)
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2022/g, "-")
    .replace(/\u2026/g, "...")
    .replace(/[^\x00-\xFF]/g, "?");

const escapePdf = (value) =>
  toLatin1(value).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");

const buildPdf = (lang) => {
  const c = content[lang];
  const r = c.resume;
  const pages = [];
  let ops = [];
  let y = pageHeight - margin;

  const newPage = () => {
    if (ops.length) pages.push(ops.join("\n"));
    ops = [];
    y = pageHeight - margin;
  };
  const ensure = (h) => {
    if (y - h < margin) newPage();
  };
  const text = (t, x, posY, font = "F1", size = 11, color = BODY) => {
    ops.push(
      `BT /${font} ${size} Tf ${color[0]} ${color[1]} ${color[2]} rg 1 0 0 1 ${x} ${posY} Tm (${escapePdf(t)}) Tj ET`,
    );
  };
  const wrap = (t, maxChars) => {
    const lines = [];
    let cur = "";
    for (const word of String(t).split(/\s+/)) {
      const cand = cur ? `${cur} ${word}` : word;
      if (cand.length > maxChars && cur) {
        lines.push(cur);
        cur = word;
      } else cur = cand;
    }
    if (cur) lines.push(cur);
    return lines;
  };
  const block = (t, o = {}) => {
    const {
      font = "F1",
      size = 10.5,
      color = BODY,
      leading = size * 1.45,
      x = margin,
      gap = 6,
    } = o;
    const maxChars = o.maxChars ?? Math.floor((contentWidth - (x - margin)) / (size * 0.5));
    const lines = wrap(t, maxChars);
    ensure(lines.length * leading + gap);
    for (const line of lines) {
      text(line, x, y, font, size, color);
      y -= leading;
    }
    y -= gap;
  };
  const heading = (t) => {
    ensure(40);
    y -= 6;
    text(t.toUpperCase(), margin, y, "F2", 12, ACCENT);
    y -= 7;
    ops.push(`0.7 0.75 0.72 RG 0.6 w ${margin} ${y} m ${pageWidth - margin} ${y} l S`);
    y -= 15;
  };
  const bullets = (items) => {
    for (const item of items) {
      const lines = wrap(item, Math.floor((contentWidth - 14) / (10.5 * 0.5)));
      ensure(lines.length * 15 + 3);
      text("-", margin + 2, y, "F2", 10.5, ACCENT);
      lines.forEach((line, i) => text(line, margin + 14, y - i * 15, "F1", 10.5, BODY));
      y -= lines.length * 15 + 2;
    }
    y -= 4;
  };

  newPage();

  // Header
  text(site.name, margin, y, "F2", 24, INK);
  y -= 22;
  text(r.headline, margin, y, "F1", 10.5, SOFT);
  y -= 16;
  text(`${site.email}  |  ${site.basedIn}`, margin, y, "F1", 10, SOFT);
  y -= 13;
  text(`linkedin.com/in/cristhian-guerrero-z  |  github.com/kriswarrior  |  flowmindstudio.com`, margin, y, "F1", 10, SOFT);
  y -= 8;
  ops.push(`${ACCENT.join(" ")} RG 1.4 w ${margin} ${y} m ${pageWidth - margin} ${y} l S`);
  y -= 8;

  heading(r.profileTitle);
  block(r.profile, { size: 11 });

  heading(r.frontsTitle);
  for (const f of c.fronts.items) {
    block(`${f.name}: ${f.tags.join(", ")}`, { gap: 3 });
  }
  y -= 4;

  heading(r.projectTitle);
  block(`${c.project.title}  |  flowmindstudio.com`, { font: "F2", size: 11, color: INK, gap: 2 });
  block(`${c.project.subtitle} ${c.project.body}`, { gap: 4 });
  bullets(c.project.shows);

  heading(r.experienceTitle);
  for (const item of c.experience.items) {
    block(`${item.title} | ${item.company}`, { font: "F2", size: 11, color: INK, gap: 1 });
    block(`${item.period}  |  ${item.location}`, { size: 9.5, color: SOFT, gap: 4 });
    block(item.body, { gap: 3 });
    bullets(item.highlights);
  }

  heading(r.educationTitle);
  block(c.credentials.main.title, { font: "F2", size: 11, color: INK, gap: 1 });
  block(`${c.credentials.main.school}, ${c.credentials.main.place}`, { gap: 1 });
  block(`${c.credentials.main.period}  |  ${c.credentials.main.branches.join(" / ")}`, { size: 9.5, color: SOFT, gap: 8 });
  for (const o of c.credentials.other) {
    block(o.school, { font: "F2", size: 11, color: INK, gap: 1 });
    block(o.degree, { gap: 1 });
    block(o.period, { size: 9.5, color: SOFT, gap: 8 });
  }

  heading(r.stackTitle);
  for (const g of c.arsenal.groups) {
    block(`${g.title}: ${g.items.join(", ")}`, { gap: 3 });
  }
  y -= 6;
  block(`${site.origin}${site.basePath}/${lang === "es" ? "es/" : ""}`, { size: 9.5, color: SOFT });

  if (ops.length) pages.push(ops.join("\n"));

  // Assemble PDF bytes (latin1 so offsets match byte length)
  const n = pages.length;
  const fontRegular = 3 + n * 2;
  const fontBold = fontRegular + 1;
  let pdf = "%PDF-1.4\n";
  const offsets = [];
  const add = (idx, body) => {
    offsets[idx] = Buffer.byteLength(pdf, "latin1");
    pdf += `${idx} 0 obj\n${body}\nendobj\n`;
  };

  add(1, "<< /Type /Catalog /Pages 2 0 R >>");
  add(2, `<< /Type /Pages /Count ${n} /Kids [${pages.map((_, i) => `${3 + i * 2} 0 R`).join(" ")}] >>`);
  pages.forEach((stream, i) => {
    const pageObj = 3 + i * 2;
    add(
      pageObj,
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 ${fontRegular} 0 R /F2 ${fontBold} 0 R >> >> /Contents ${pageObj + 1} 0 R >>`,
    );
    add(pageObj + 1, `<< /Length ${Buffer.byteLength(stream, "latin1")} >>\nstream\n${stream}\nendstream`);
  });
  add(fontRegular, "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
  add(fontBold, "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");

  const xref = Buffer.byteLength(pdf, "latin1");
  const total = fontBold;
  pdf += `xref\n0 ${total + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= total; i += 1) pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  pdf += `trailer\n<< /Size ${total + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return Buffer.from(pdf, "latin1");
};

fs.mkdirSync(outputDir, { recursive: true });
for (const lang of ["en", "es"]) {
  const file = path.join(outputDir, `Cristhian-Guerrero-Zaldivar-CV-${lang.toUpperCase()}.pdf`);
  fs.writeFileSync(file, buildPdf(lang));
  console.log(`Generated ${path.relative(process.cwd(), file)}`);
}
