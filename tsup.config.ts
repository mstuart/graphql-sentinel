import { defineConfig } from 'tsup';

import packageJson from './package.json' with { type: 'json' };

export default defineConfig({
  clean: true,
  define: {
    'process.env.PACKAGE_VERSION': JSON.stringify(packageJson.version),
  },
  dts: true,
  entry: ['src/index.ts', 'src/cli.ts'],
  format: ['esm', 'cjs'],
  shims: true,
  sourcemap: true,
  splitting: false,
  target: 'node18',
});
