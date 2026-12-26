// Photographs the gallery designs with Chrome and saves one .webp next to each.
// Run `npm run thumbnails` after adding or changing a design, or
// `npm run thumbnails hero/halden` for just that one.
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { glob, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import sharp from "sharp";

const folder = path.resolve("public/templates");
// The size a section's designs are photographed at. Small ones are taken at
// a higher density, and as they look at rest.
const sizes = JSON.parse(await readFile("src/lib/thumbnail-sizes.json"));
const chrome = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].find((file) => file && existsSync(file));
if (!chrome) throw new Error("Chrome not found. Set CHROME_PATH to it.");

const chosen = process.argv.slice(2);
const designs = [];
for await (const file of glob("*/*.html", { cwd: folder })) {
  const name = file.replaceAll("\\", "/").replace(".html", "");
  if (!chosen.length || chosen.includes(name)) designs.push(name);
}

async function photograph(name) {
  const [width, height] = sizes[name.split("/")[0]];
  const small = width < 1000;
  const temporary = await mkdtemp(path.join(tmpdir(), "thumbnail-"));
  const photo = path.join(temporary, "photo.png");
  let page = pathToFileURL(path.join(folder, `${name}.html`)).href;
  if (small) {
    // Chrome has no windows this narrow, so the design goes in a frame.
    const frame = path.join(temporary, "frame.html");
    await writeFile(
      frame,
      `<iframe src="${page}" style="position:fixed;inset:0;border:0;width:${width}px;height:${height}px"></iframe>`,
    );
    page = pathToFileURL(frame).href;
  }
  await new Promise((resolve, reject) => {
    spawn(chrome, [
      "--headless=new",
      "--hide-scrollbars",
      `--user-data-dir=${path.join(temporary, "profile")}`,
      ...(small
        ? ["--force-device-scale-factor=2", "--force-prefers-reduced-motion"]
        : []),
      `--window-size=${Math.max(width, 800)},${height}`,
      "--virtual-time-budget=6000",
      `--screenshot=${photo}`,
      page,
    ])
      .on("exit", resolve)
      .on("error", reject);
  });
  const density = small ? 2 : 1;
  await sharp(photo)
    .extract({
      left: 0,
      top: 0,
      width: width * density,
      height: height * density,
    })
    .resize(800)
    .webp({ quality: 78 })
    .toFile(path.join(folder, `${name}.webp`));
  await rm(temporary, { recursive: true, force: true, maxRetries: 5 });
  console.log(name);
}

const workers = Array.from({ length: 6 }, async () => {
  while (designs.length) await photograph(designs.shift());
});
await Promise.all(workers);
