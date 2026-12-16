/**
 * Post-build step for GitHub Pages (same approach as site-bronze).
 *
 * `next build` writes the default locale under `out/pt/`. GitHub Pages has no
 * rewrites, so we move `out/pt/*` up to `out/*` (PT is served at `/`) and leave
 * a meta-refresh stub at `/pt/` pointing to `/`. English stays at `/en/`.
 */
import { existsSync } from "node:fs";
import { mkdir, readdir, rename, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";

const OUT = "out";
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

async function main() {
  const ptDir = join(OUT, "pt");
  if (!existsSync(ptDir)) throw new Error("out/pt not found — did next build run?");

  for (const entry of await readdir(ptDir)) {
    const target = join(OUT, entry);
    if (existsSync(target)) await rm(target, { recursive: true, force: true });
    await rename(join(ptDir, entry), target);
  }
  await rm(ptDir, { recursive: true, force: true });
  await mkdir(ptDir, { recursive: true });
  const url = `${BASE_PATH}/`;
  await writeFile(
    join(ptDir, "index.html"),
    `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="robots" content="noindex"><link rel="canonical" href="${url}"><meta http-equiv="refresh" content="0; url=${url}"><title>UP Bioprodutos</title></head><body><a href="${url}">UP Bioprodutos</a></body></html>`,
  );
  console.log("post-build: PT moved to root, /pt/ stub written");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
