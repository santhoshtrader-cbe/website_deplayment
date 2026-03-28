const fs = require('fs');
const path = require('path');

const OUT_DIR = 'public';
const SKIP = new Set([
  OUT_DIR,
  'node_modules',
  '.git',
  '.vercel',
  'package.json',
  'package-lock.json',
  'pnpm-lock.yaml',
  'yarn.lock'
]);

function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

function rimraf(targetPath) {
  if (!fs.existsSync(targetPath)) return;

  const stat = fs.lstatSync(targetPath);
  if (stat.isDirectory()) {
    for (const entry of fs.readdirSync(targetPath)) {
      rimraf(path.join(targetPath, entry));
    }
    fs.rmdirSync(targetPath);
    return;
  }

  fs.unlinkSync(targetPath);
}

function copyFileSync(src, dst) {
  ensureDir(path.dirname(dst));
  fs.copyFileSync(src, dst);
}

function copyRecursiveSync(src, dst) {
  const stat = fs.lstatSync(src);

  if (stat.isDirectory()) {
    ensureDir(dst);
    for (const entry of fs.readdirSync(src)) {
      copyRecursiveSync(path.join(src, entry), path.join(dst, entry));
    }
    return;
  }

  copyFileSync(src, dst);
}

function copyIntoPublic() {
  rimraf(OUT_DIR);
  ensureDir(OUT_DIR);

  const entries = fs.readdirSync('.');
  for (const name of entries) {
    if (SKIP.has(name)) continue;
    copyRecursiveSync(path.join('.', name), path.join(OUT_DIR, name));
  }
}

copyIntoPublic();
console.log('Build complete: copied static site into ./public');
