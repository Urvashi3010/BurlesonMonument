// Bundles src/ into dist/ with esbuild and copies index.html + public/.
import { build, context } from 'esbuild';
import { cpSync, mkdirSync, rmSync, readFileSync, writeFileSync } from 'node:fs';

const watch = process.argv.includes('--watch');
rmSync('dist', { recursive: true, force: true });
mkdirSync('dist', { recursive: true });

writeFileSync('dist/index.html', readFileSync('index.html', 'utf8'));

const opts = {
  entryPoints: ['src/main.jsx'],
  bundle: true,
  minify: !watch,
  sourcemap: watch,
  outdir: 'dist/assets',
  jsx: 'automatic',
  loader: { '.jpg': 'file', '.png': 'file' },
  publicPath: '/assets',
  assetNames: 'img/[name]-[hash]',
  define: { 'process.env.NODE_ENV': watch ? '"development"' : '"production"' },
  logLevel: 'info',
};
if (watch) { const ctx = await context(opts); await ctx.watch(); console.log('watching…'); }
else await build(opts);
