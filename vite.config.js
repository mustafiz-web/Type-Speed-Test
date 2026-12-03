import { defineConfig } from 'vite';
import fs from 'node:fs';
import path from 'node:path';

function flashTypePwaPlugin() {
  return {
    name: 'flashtype-pwa-precache',
    closeBundle() {
      const distDir = path.resolve('dist');
      const swPath = path.join(distDir, 'sw.js');
      if (!fs.existsSync(swPath)) return;

      const assets = ['/'];
      const walk = (dir) => {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
          const full = path.join(dir, entry.name);
          if (entry.isDirectory()) {
            walk(full);
          } else {
            const rel = '/' + path.relative(distDir, full).replace(/\\/g, '/');
            if (rel === '/sw.js' || rel.endsWith('.map') || entry.name === '.gitkeep') continue;
            assets.push(rel);
          }
        }
      };
      walk(distDir);

      let swCode = fs.readFileSync(swPath, 'utf8');
      const stamp = `flashtype-${Date.now().toString(36)}`;
      swCode = swCode.replace("'flashtype-v1'", `'${stamp}'`);
      swCode = swCode.replace('self.__PRECACHE_MANIFEST', JSON.stringify(assets));
      fs.writeFileSync(swPath, swCode, 'utf8');
    }
  };
}

export default defineConfig({
  root: './',
  publicDir: 'public',
  plugins: [flashTypePwaPlugin()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: true,
    emptyOutDir: true
  },
  server: {
    port: 3000,
    open: false
  }
});
