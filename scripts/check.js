// Repository checks for MuseSquad. Run: node scripts/check.js
// Verifies required files exist, package.json is valid, and every
// JavaScript source file parses. No dependencies.
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
let failures = 0;

function check(name, ok) {
  console.log(`${ok ? "ok" : "FAIL"} - ${name}`);
  if (!ok) failures += 1;
}

const requiredFiles = [
  "README.md",
  "LICENSE",
  "CHANGELOG.md",
  "CONTRIBUTING.md",
  "SECURITY.md",
  "package.json",
  "www/index.html",
  "www/app.js",
  "www/styles.css",
  "electron/main.js",
  "electron/preload.js",
];
for (const file of requiredFiles) {
  check(`${file} exists`, fs.existsSync(path.join(root, file)));
}

let pkg = null;
try {
  pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
  check("package.json is valid JSON", true);
} catch (error) {
  check(`package.json is valid JSON (${error.message})`, false);
}
if (pkg) {
  check("package.json name is musesquad", pkg.name === "musesquad");
  check("package.json has a version", typeof pkg.version === "string" && pkg.version.length > 0);
  check("package.json license is MIT", pkg.license === "MIT");
}

const license = fs.readFileSync(path.join(root, "LICENSE"), "utf8");
check("LICENSE is the MIT License", license.includes("MIT License"));

const jsFiles = ["www/app.js", "electron/main.js", "electron/preload.js", "scripts/check.js"];
for (const file of jsFiles) {
  try {
    new vm.Script(fs.readFileSync(path.join(root, file), "utf8"), { filename: file });
    check(`${file} parses`, true);
  } catch (error) {
    check(`${file} parses (${error.message})`, false);
  }
}

const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");
check("README links the license", readme.includes("LICENSE"));
check("README links the changelog", readme.includes("CHANGELOG.md"));

if (failures > 0) {
  console.error(`\n${failures} check(s) failed.`);
  process.exit(1);
}
console.log("\nAll checks passed.");
