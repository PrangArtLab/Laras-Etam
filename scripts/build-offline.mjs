// Membuat laras-etam-offline.html: satu berkas HTML mandiri untuk dibuka luring.
// Memakai konfigurasi vite.config.ts dengan VITE_OFFLINE_SINGLEFILE=1 (viteSingleFile, tanpa PWA).
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const tmp = '.tmp-offline-dist';
rmSync(tmp, { recursive: true, force: true });

const res = spawnSync('npx', ['vite', 'build', '--outDir', tmp, '--emptyOutDir'], {
  stdio: 'inherit',
  env: { ...process.env, VITE_OFFLINE_SINGLEFILE: '1' },
  shell: process.platform === 'win32',
});
if (res.status !== 0) {
  console.error('build-offline: vite build gagal');
  process.exit(res.status ?? 1);
}

const src = join(tmp, 'index.html');
if (!existsSync(src)) {
  console.error('build-offline: index.html tidak dihasilkan');
  process.exit(1);
}
mkdirSync('dist', { recursive: true });
copyFileSync(src, join('dist', 'laras-etam-offline.html'));
rmSync(tmp, { recursive: true, force: true });
console.log('build-offline: dist/laras-etam-offline.html dibuat');
