import { fileURLToPath } from 'node:url';
import { defineConfig, normalizePath, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const themeSource = fileURLToPath(new URL('../../packages/theme/src/index.ts', import.meta.url));
const themeStyles = fileURLToPath(new URL('../../packages/theme/src/styles/index.css', import.meta.url));
const themesDir = fileURLToPath(new URL('../../packages/theme/src/themes', import.meta.url));
const registryFile = normalizePath(fileURLToPath(new URL('../../packages/theme/src/registry.ts', import.meta.url)));

/** Dev-only: adding/removing a *.theme.ts file refreshes the import.meta.glob registry without a restart. */
function themeDirectoryWatcher(): Plugin {
  return {
    name: 'neodesign-theme-directory-watcher',
    apply: 'serve',
    configureServer(server) {
      server.watcher.add(themesDir);
      let timer: ReturnType<typeof setTimeout> | undefined;
      const refreshRegistry = (file: string) => {
        const normalized = normalizePath(file);
        if (!normalized.endsWith('.theme.ts') || !normalized.includes('/packages/theme/src/themes/')) return;
        if (timer) clearTimeout(timer);
        timer = setTimeout(() => {
          for (const mod of server.moduleGraph.getModulesByFile(registryFile) ?? []) {
            server.moduleGraph.invalidateModule(mod);
          }
          server.ws.send({ type: 'full-reload' });
        }, 80);
      };
      server.watcher.on('add', refreshRegistry);
      server.watcher.on('unlink', refreshRegistry);
    },
  };
}

export default defineConfig(({ command }) => ({
  plugins: [react(), themeDirectoryWatcher()],
  base: './',
  // During dev, read the theme package directly from source: adding a *.theme.ts file is picked up live.
  // Production builds consume the built package through its normal exports.
  resolve: command === 'serve' ? {
    alias: [
      { find: /^@super-quail\/quail-design\/styles\.css$/, replacement: themeStyles },
      { find: /^@super-quail\/quail-design$/, replacement: themeSource },
    ],
  } : undefined,
  build: {
    target: 'es2022',
    outDir: 'dist',
    emptyOutDir: true,
    cssCodeSplit: false,
    assetsInlineLimit: 100_000_000,
    sourcemap: false,
    modulePreload: { polyfill: false },
    chunkSizeWarningLimit: 1600,
  },
}));
