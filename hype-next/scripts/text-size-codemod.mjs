// text-size codemod for HYPE — maps arbitrary text-[Npx] to named tokens.
import { readFile, writeFile } from "node:fs/promises";
import { execSync } from "node:child_process";

const mapping = {
  8: "text-2xs",
  9: "text-2xs",
  10: "text-2xs",
  11: "text-xs",
  12: "text-sm",
  13: "text-sm",
  14: "text-base",
  15: "text-base",
  16: "text-md",
  17: "text-md",
  18: "text-lg",
  19: "text-lg",
  20: "text-lg",
  22: "text-xl",
  24: "text-xl",
  26: "text-2xl",
  28: "text-hero",
  30: "text-hero-md",
  32: "text-2xl",
  34: "text-2xl",
  36: "text-headline",
  40: "text-3xl",
  42: "text-3xl",
  44: "text-display-sm",
  46: "text-display-sm",
  48: "text-display",
  56: "text-4xl",
  64: "text-poster-md",
  80: "text-5xl",
};

const preserve = [160, 200];
const pattern = /text-\[([0-9]+)px\]/g;

function findFiles() {
  const out = execSync("find src -type f \\( -name '*.tsx' -o -name '*.ts' -o -name '*.css' \\)", {
    cwd: process.cwd(),
    encoding: "utf-8",
  });
  return out.trim().split("\n").filter(Boolean).map((p) => (p.startsWith("/") ? p : `${process.cwd()}/${p}`));
}

async function run() {
  const files = findFiles();
  let replacedTotal = 0;
  let fileCount = 0;
  const warnings = [];

  for (const file of files) {
    let content = await readFile(file, "utf-8");
    const original = content;
    content = content.replace(pattern, (match, nStr) => {
      const n = Number(nStr);
      if (preserve.includes(n)) return match;
      const token = mapping[n];
      if (!token) {
        warnings.push(`${file}: no mapping for text-[${n}px]`);
        return match;
      }
      replacedTotal++;
      return token;
    });
    if (content !== original) {
      fileCount++;
      await writeFile(file, content, "utf-8");
    }
  }

  console.log(`Replaced ${replacedTotal} arbitrary text sizes across ${fileCount} files.`);
  if (warnings.length) {
    console.warn("\nWarnings:");
    warnings.forEach((w) => console.warn(`  ${w}`));
  }
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
