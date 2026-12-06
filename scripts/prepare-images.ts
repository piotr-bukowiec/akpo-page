/**
 * One-off asset pipeline: converts the selected images from the scraped legacy
 * sites (site-pl/, site-fr/) into optimised webp files in public/images/ and
 * writes blur placeholders + intrinsic sizes to src/data/images.generated.ts.
 *
 * Run with:  bun run images
 *
 * The scraped folders are only needed when (re)running this script; the
 * generated files are what the app uses.
 */
import { copyFile, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

type Sharp = ReturnType<typeof sharp>;

const ROOT = path.resolve(import.meta.dir, "..");
const PL = path.join(ROOT, "site-pl/wp-content/uploads");
const FR = path.join(ROOT, "site-fr/wp-content/uploads");
const OUT = path.join(ROOT, "public/images");

/** Crop expressed as fractions of the source image (0–1). */
type Crop = { top: number; height: number; left?: number; width?: number };

type Job = {
  src: string;
  out: string; // relative to public/images, without extension
  width?: number; // max output width
  crop?: Crop;
  /** Turn a flat white background into transparency (logos). */
  whiteToAlpha?: boolean;
  quality?: number;
};

const jobs: Job[] = [
  // Brand
  { src: `${PL}/2024/05/logo.png`, out: "brand/logo", whiteToAlpha: true, quality: 100 },

  // Hero (real project photo, no baked-in text)
  { src: `${PL}/2026/10/10C.webp`, out: "hero/hero", width: 1600 },

  // Service cards – top part of the 2026 tile renders (the lower part carries Polish text)
  ...(
    [
      ["kafelek-stolkarka-aluminiowa.png", "aluminium", { top: 0, height: 0.52 }],
      ["kafelek-elewacje-wentylowane.png", "facades", { top: 0, height: 0.52 }],
      ["kafelek-konstrukcje-caloszklane-1.png", "glass", { top: 0, height: 0.52 }],
      ["kafelek-oslony-przeciwsloneczne-1.png", "shading", { top: 0, height: 0.5 }],
      ["kafelek-bramy-1.png", "gates", { top: 0, height: 0.52 }],
      ["kafelek-moskitiery-1.png", "insect-screens", { top: 0.02, height: 0.52 }],
      ["DRZWI-KAFELEK.png", "doors", { top: 0.3, height: 0.52 }],
    ] as const
  ).map(([file, out, crop]): Job => ({
    src: `${PL}/2026/10/${file}`,
    out: `services/${out}`,
    width: 1200,
    crop,
  })),

  // CNC / metalwork
  ...[1, 2, 3, 4, 5, 6].map((n): Job => ({ src: `${PL}/2026/06/cnc-${n}.webp`, out: `cnc/cnc-${n}`, width: 1200 })),

  // Projects (5 × 3 photos)
  ...[10, 11, 12, 13, 14].flatMap((n) =>
    ["A", "B", "C"].map((l): Job => ({
      src: `${PL}/2026/10/${n}${l}.webp`,
      out: `projects/${n}${l.toLowerCase()}`,
      width: 1600,
    })),
  ),

  // Catalogue covers
  { src: `${PL}/2026/09/katalog-pl.jpg`, out: "catalogs/doors-pl", width: 800 },
  { src: `${FR}/2026/09/katalog-fr.jpg`, out: "catalogs/doors-fr", width: 800 },
  { src: `${PL}/2026/11/okladka-oslony-przeciwsloneczne.jpg`, out: "catalogs/shading", width: 800 },

  // Partner logos (320×250 on white in the source)
  ...(
    [
      ["2018/10/aliplast.png", "aliplast"],
      ["2023/12/Nowy-projekt.png", "aluprof"],
      ["2026/01/reynaers.png", "reynaers"],
      ["2018/10/wicona.png", "wicona"],
      ["2018/10/pressglass.png", "pressglass"],
      ["2018/10/winkhaus.png", "winkhaus"],
      ["2018/10/dormakaba.png", "dormakaba"],
      ["2018/10/polflam.png", "polflam"],
    ] as const
  ).map(([file, out]): Job => ({ src: `${PL}/${file}`, out: `partners/${out}`, whiteToAlpha: true, quality: 100 })),
];

type Meta = { width: number; height: number; blurDataURL: string };

/**
 * "Colour to alpha" for white: every pixel becomes the most transparent colour
 * that composites back to the original over white. Keeps anti-aliased edges
 * clean on dark backgrounds.
 */
async function whiteToAlpha(input: Sharp): Promise<Sharp> {
  const { data, info } = await input.ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i]!,
      g = data[i + 1]!,
      b = data[i + 2]!,
      a0 = data[i + 3]! / 255;
    const a = Math.max(255 - r, 255 - g, 255 - b) / 255;
    if (a === 0) {
      data[i + 3] = 0;
      continue;
    }
    data[i] = Math.round((r - 255 * (1 - a)) / a);
    data[i + 1] = Math.round((g - 255 * (1 - a)) / a);
    data[i + 2] = Math.round((b - 255 * (1 - a)) / a);
    data[i + 3] = Math.round(a * a0 * 255);
  }
  return sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } }).trim();
}

async function run() {
  const meta: Record<string, Meta> = {};

  for (const job of jobs) {
    let img = sharp(job.src);
    const { width: w = 0, height: h = 0 } = await img.metadata();

    if (job.crop) {
      const { top, height, left = 0, width = 1 } = job.crop;
      img = img.extract({
        left: Math.round(left * w),
        top: Math.round(top * h),
        width: Math.round(width * w),
        height: Math.round(height * h),
      });
      img = sharp(await img.toBuffer());
    }
    if (job.whiteToAlpha) img = await whiteToAlpha(img);
    if (job.width) img = img.resize({ width: job.width, withoutEnlargement: true });

    const file = path.join(OUT, `${job.out}.webp`);
    await mkdir(path.dirname(file), { recursive: true });
    const lossless = job.quality === 100;
    const info = await img.webp(lossless ? { lossless: true } : { quality: job.quality ?? 80 }).toFile(file);

    const blur = await sharp(file).resize(16).webp({ quality: 40 }).toBuffer();
    meta[`/images/${job.out}.webp`] = {
      width: info.width,
      height: info.height,
      blurDataURL: `data:image/webp;base64,${blur.toString("base64")}`,
    };
    console.log(`✓ ${job.out}.webp  ${info.width}×${info.height}  ${(info.size / 1024).toFixed(0)} KB`);
  }

  // Open Graph image (1200×630) from the hero photo
  await sharp(`${PL}/2026/10/10C.webp`)
    .resize(1200, 630, { fit: "cover" })
    .jpeg({ quality: 82 })
    .toFile(path.join(OUT, "og.jpg"));
  console.log("✓ og.jpg");

  // Favicon / app icon from the logo symbol
  await sharp(`${PL}/2024/08/logo3.png`).png().toFile(path.join(ROOT, "src/app/icon.png"));
  console.log("✓ src/app/icon.png");

  // Flags (flag-icons, 4:3) used by the language switcher and contact tiles
  await mkdir(path.join(ROOT, "public/flags"), { recursive: true });
  for (const code of ["pl", "fr", "gb", "de"]) {
    await copyFile(
      path.join(ROOT, `node_modules/flag-icons/flags/4x3/${code}.svg`),
      path.join(ROOT, `public/flags/${code}.svg`),
    );
  }
  console.log("✓ public/flags/*.svg");

  const body =
    "// Generated by scripts/prepare-images.ts – do not edit by hand.\n" +
    "export type ImageMeta = { width: number; height: number; blurDataURL: string };\n\n" +
    `export const imageMeta = ${JSON.stringify(meta, null, 2)} as const satisfies Record<string, ImageMeta>;\n\n` +
    "export type ImagePath = keyof typeof imageMeta;\n";
  await writeFile(path.join(ROOT, "src/data/images.generated.ts"), body);
  console.log("✓ src/data/images.generated.ts");
}

await run();
