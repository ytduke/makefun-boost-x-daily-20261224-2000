// Entry program for the Make.Fun Boost X bounty boost-x-daily-20261224-2000.
// It validates the quote-post list in POSTS.json and copies that file,
// byte for byte, into the output directory. Nothing else is scored.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const sourcePath = join(botDir, "POSTS.json");

const parsed = JSON.parse(readFileSync(sourcePath, "utf8"));
if (!Array.isArray(parsed.posts) || parsed.posts.length < 1 || parsed.posts.length > 4) {
  throw new Error("POSTS.json must list between 1 and 4 post URLs");
}
for (const url of parsed.posts) {
  if (typeof url !== "string" || !/^https:\/\/(x|twitter)\.com\/[A-Za-z0-9_]+\/status\/\d+$/.test(url)) {
    throw new Error(`not an X status URL: ${url}`);
  }
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, join(outputDir, "POSTS.json"));
