// Cutest Dog Picture Showdown — entry program.
// Copies the generated dog portrait (entry.png, shipped in this repo)
// to the output directory and verifies it byte-for-byte.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const EXPECTED_SHA256 =
  "b189a300e1b7701c28b68da49c76c2caf923a80f49d4f9857027570108551dee";
const MAX_BYTES = 1048576;

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const data = readFileSync(src);
// PNG magic bytes: 89 50 4E 47 0D 0A 1A 0A — the gate only accepts whole PNG/JPEG.
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!data.subarray(0, 8).equals(PNG_MAGIC)) {
  throw new Error("entry.png is not a whole PNG file");
}
if (data.length > MAX_BYTES) {
  throw new Error(`entry.png is ${data.length} bytes, over the 1 MiB gate`);
}
const dest = join(outDir, "entry.png");
copyFileSync(src, dest);

const written = readFileSync(dest);
const sha = createHash("sha256").update(written).digest("hex");
if (sha !== EXPECTED_SHA256) {
  throw new Error(`sha256 mismatch after copy: ${sha}`);
}
console.log(`Wrote ${written.length} bytes to ${dest} (sha256 ${sha})`);
