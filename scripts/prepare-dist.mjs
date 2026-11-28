import { mkdir, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outputRoot = path.join(projectRoot, 'dist');

await rm(outputRoot, { recursive: true, force: true });
await mkdir(path.join(outputRoot, 'css'), { recursive: true });
await mkdir(path.join(outputRoot, 'js'), { recursive: true });
await mkdir(path.join(outputRoot, 'assets', 'images'), { recursive: true });

console.log('Prepared clean dist/ output directory.');
