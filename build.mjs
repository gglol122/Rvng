import { build } from 'esbuild';
import path from 'path';
import fs from 'fs';

const pluginName = 'RelationshipNotifier';
const entryPoint = `./plugins/${pluginName}/src/index.ts`;
const outputDir = './dist';

// Ensure the dist folder exists
if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir);

build({
  entryPoints: [entryPoint],
  bundle: true,
  minify: true,
  format: 'esm',
  outfile: path.join(outputDir, 'index.js'),
  external: ['@revenge-mod/*', '@vendetta/*', 'react'],
  loader: { '.ts': 'ts', '.tsx': 'tsx' },
  jsx: 'automatic',
}).then(() => {
  // Copy manifest to dist so Revenge can find it
  fs.copyFileSync(`./plugins/${pluginName}/manifest.json`, `${outputDir}/manifest.json`);
  console.log('Build successful! Files are in /dist');
}).catch((e) => {
  console.error('Build failed:', e);
  process.exit(1);
});
