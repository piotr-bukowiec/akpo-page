/**
 * Writes small, valid placeholder PDFs to public/catalogs/ so the downloads
 * section works before the real catalogues are supplied.
 * Replace the files with the real PDFs (same names) – sizes update on rebuild.
 *
 * Run with:  bun run catalogs:placeholders
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const OUT = path.resolve(import.meta.dir, "../public/catalogs");

function pdf(lines: string[]): Buffer {
  const esc = (s: string) => s.replace(/[\\()]/g, (c) => `\\${c}`);
  const text = lines.map((l, i) => `BT /F1 ${i === 0 ? 22 : 12} Tf 72 ${720 - i * 32} Td (${esc(l)}) Tj ET`).join("\n");
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 5 0 R >> >> /Contents 4 0 R >>",
    `<< /Length ${Buffer.byteLength(text)} >>\nstream\n${text}\nendstream`,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  ];
  let body = "%PDF-1.4\n";
  const offsets: number[] = [];
  objects.forEach((o, i) => {
    offsets.push(Buffer.byteLength(body));
    body += `${i + 1} 0 obj\n${o}\nendobj\n`;
  });
  const xref = Buffer.byteLength(body);
  body += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  body += offsets.map((o) => `${String(o).padStart(10, "0")} 00000 n \n`).join("");
  body += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return Buffer.from(body, "latin1");
}

const files: Record<string, string[]> = {
  "katalog-drzwi-pl.pdf": [
    "AKPO - Katalog drzwi",
    "PLACEHOLDER - test file",
    "Replace with the real catalogue (same file name).",
  ],
  "catalogue-portes-fr.pdf": [
    "AKPO - Catalogue de portes",
    "PLACEHOLDER - test file",
    "Replace with the real catalogue (same file name).",
  ],
  "katalog-oslony-przeciwsloneczne-pl-fr.pdf": [
    "AKPO - Katalog oslon przeciwslonecznych",
    "Catalogue des protections solaires",
    "PLACEHOLDER - test file",
    "Replace with the real catalogue (same file name).",
  ],
};

await mkdir(OUT, { recursive: true });
for (const [name, lines] of Object.entries(files)) {
  await writeFile(path.join(OUT, name), pdf(lines));
  console.log(`✓ public/catalogs/${name}`);
}
