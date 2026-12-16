/**
 * Bundles tools/hero-part.src.js (three.js, tree-shaken) into public/js/hero-part.js.
 * Uses rolldown and three from the Phase 2 workspace so the site itself has no node_modules.
 * Usage: node tools/bundle.mjs
 */
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const nm = join(here, '..', '..', 'phase-2', 'prototypes', 'node_modules');
const { build } = await import(pathToFileURL(join(nm, 'rolldown', 'dist', 'index.mjs')).href);

await build({
  input: join(here, 'hero-part.src.js'),
  resolve: {
    alias: {
      'three/examples/jsm/environments/RoomEnvironment.js': join(nm, 'three', 'examples', 'jsm', 'environments', 'RoomEnvironment.js'),
      three: join(nm, 'three', 'build', 'three.module.js'),
    },
  },
  output: { dir: join(here, '..', 'public', 'js'), entryFileNames: 'hero-part.js', chunkFileNames: 'part-scene.js', format: 'esm', minify: true, banner: '/* Designix hero part. Includes three.js (MIT licence, three.js authors). */' },
});
console.log('Bundled public/js/hero-part.js');
