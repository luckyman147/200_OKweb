import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const rootDir = path.resolve(import.meta.dirname, "..", "..");
const teamDesktopDir = path.join(rootDir, ".claude", "worktrees", "ai-team-collaboration-a124bc", "desktop");
const installerDir = fs.existsSync(path.join(teamDesktopDir, "release"))
  ? path.join(teamDesktopDir, "release")
  : path.join(rootDir, "desktop", "dist-installer");
const downloadsDir = path.join(rootDir, "website", "public", "downloads");
const manifestPath = path.join(rootDir, "website", "public", "release.json");
const desktopPkgPath = fs.existsSync(path.join(teamDesktopDir, "package.json"))
  ? path.join(teamDesktopDir, "package.json")
  : path.join(rootDir, "desktop", "package.json");

const { version } = JSON.parse(fs.readFileSync(desktopPkgPath, "utf8"));
const fileName = `200-OK-Setup-${version}.exe`;
const sourceExe = path.join(installerDir, fileName);

if (!fs.existsSync(sourceExe)) {
  console.error(`Missing installer: ${sourceExe}\nRun "npm --prefix ../desktop run build:win" first.`);
  process.exit(1);
}

// Hosting the .exe elsewhere (e.g. a GitHub Release) keeps the Vercel deploy small:
//   node scripts/sync-installer.mjs --base-url https://github.com/<owner>/<repo>/releases/download/v<version>
// or set DOWNLOAD_BASE_URL. Without it the installer is copied into public/downloads.
const baseUrlArg = process.argv.indexOf("--base-url");
const baseUrl = (baseUrlArg > -1 ? process.argv[baseUrlArg + 1] : process.env.DOWNLOAD_BASE_URL) ?? "";
let hashedExe = sourceExe;
if (!baseUrl) {
  fs.mkdirSync(downloadsDir, { recursive: true });
  hashedExe = path.join(downloadsDir, fileName);
  fs.copyFileSync(sourceExe, hashedExe);
}

const buffer = fs.readFileSync(hashedExe);
const sha256 = crypto.createHash("sha256").update(buffer).digest("hex");
const sizeLabel = `${(buffer.length / (1024 * 1024)).toFixed(1)} MB`;
const releaseDate = new Date().toISOString().slice(0, 10);

const manifest = {
  version,
  releaseDate,
  fileName,
  downloadUrl: baseUrl ? `${baseUrl.replace(/\/+$/, "")}/${fileName}` : `/downloads/${fileName}`,
  sizeLabel,
  sha256,
  platform: "Windows 10 / 11 (x64)",
};

fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Synced ${fileName} (${sizeLabel}, sha256: ${sha256})`);
