// Downloads official assets from ombudsman.az at build time and shrinks them for the web.
// Run by the GitHub Pages workflow before `next build`.
import { mkdir, writeFile } from "node:fs/promises";

const SRC = "https://ombudsman.az/assets/images/";
const assets = [
  { file: "logo.png", out: "public/logo.png", width: 320, format: "png" },
  { file: "logox4_az.jpg", out: "public/banners/call-center.jpg", width: 960 },
  { file: "Map1_az.jpg", out: "public/banners/regions-map.jpg", width: 900 },
  { file: "muharibe_az.jpg", out: "public/banners/war-crimes.jpg", width: 720 },
  { file: "fealiyyet_az.jpg", out: "public/banners/action-program.jpg", width: 720 },
  { file: "children_az.jpg", out: "public/banners/children.jpg", width: 720 },
];

let sharp = null;
try { sharp = (await import("sharp")).default; } catch { console.warn("sharp not available — keeping original sizes"); }

await mkdir("public/banners", { recursive: true });
for (const a of assets) {
  const res = await fetch(SRC + a.file);
  if (!res.ok) throw new Error(`${a.file}: HTTP ${res.status}`);
  let buf = Buffer.from(await res.arrayBuffer());
  if (sharp) {
    const img = sharp(buf).resize({ width: a.width, withoutEnlargement: true });
    buf = a.format === "png" ? await img.png({ compressionLevel: 9 }).toBuffer() : await img.jpeg({ quality: 82, mozjpeg: true }).toBuffer();
  }
  await writeFile(a.out, buf);
  console.log(`${a.out}  ${(buf.length / 1024).toFixed(0)} KB`);
}
