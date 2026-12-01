// Name the AI-Run Wi-Fi Network — make.fun entry.
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Writes nothing inside this repository: the grading sandbox mounts /bot read-only.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const line = "404_Brains_Not_Found";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// Single line, no trailing newline: the scorer counts every byte against the cap.
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
