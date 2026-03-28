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

function copyIntoPublic() {
  fs.rmSync(OUT_DIR, { recursive: true, force: true });
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const entries = fs.readdirSync('.', { withFileTypes: true });
  for (const entry of entries) {
    if (SKIP.has(entry.name)) continue;

    const src = path.join('.', entry.name);
    const dst = path.join(OUT_DIR, entry.name);

    fs.cpSync(src, dst, { recursive: true });
  }
}

copyIntoPublic();
console.log('Build complete: copied static site into ./public');
