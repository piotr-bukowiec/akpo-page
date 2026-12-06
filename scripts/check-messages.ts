/**
 * Verifies that every messages/{locale}.json has exactly the same keys as the
 * Polish source (messages/pl.json). Run with:  bun run i18n:check
 */
import { readdir } from "node:fs/promises";
import path from "node:path";

const DIR = path.resolve(import.meta.dir, "../messages");

function keys(obj: unknown, prefix = ""): string[] {
  if (typeof obj !== "object" || obj === null) return [prefix];
  return Object.entries(obj).flatMap(([k, v]) => keys(v, prefix ? `${prefix}.${k}` : k));
}

const source = new Set(keys(await Bun.file(path.join(DIR, "pl.json")).json()));
let failed = false;
for (const file of (await readdir(DIR)).filter((f) => f.endsWith(".json") && f !== "pl.json")) {
  const other = new Set(keys(await Bun.file(path.join(DIR, file)).json()));
  const missing = [...source].filter((k) => !other.has(k));
  const extra = [...other].filter((k) => !source.has(k));
  if (missing.length || extra.length) {
    failed = true;
    console.error(`✗ ${file}\n  missing: ${missing.join(", ") || "–"}\n  extra:   ${extra.join(", ") || "–"}`);
  } else console.log(`✓ ${file} (${other.size} keys)`);
}
process.exit(failed ? 1 : 0);
