import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const artworkFile = new URL("./entry.png", import.meta.url);
const artwork = readFileSync(artworkFile);

if (artwork.length > 1_048_576 || artwork.toString("hex", 0, 8) !== "89504e470d0a1a0a") {
  throw new Error("The bundled artwork must be a PNG of at most 1 MiB.");
}

mkdirSync(output, { recursive: true });
writeFileSync(join(output, "entry.png"), artwork);
