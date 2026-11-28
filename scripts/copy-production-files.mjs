import { access, copyFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outputRoot = path.join(projectRoot, 'dist');
const publicFiles = [
  ['index.html', 'index.html'],
  ['projects/devops-toolkit/index.html', 'projects/devops-toolkit/index.html'],
  ['css/case-study.css', 'css/case-study.css'],
  ['js/main.js', 'js/main.js'],
  ['assets/images/favicon.svg', 'assets/images/favicon.svg'],
  ['assets/images/social-preview.svg', 'assets/images/social-preview.svg'],
  ['assets/images/devops-toolkit-preview.svg', 'assets/images/devops-toolkit-preview.svg'],
];

await access(path.join(outputRoot, 'css', 'app.css'));

for (const [source, destination] of publicFiles) {
  const destinationPath = path.join(outputRoot, destination);
  await mkdir(path.dirname(destinationPath), { recursive: true });
  await copyFile(path.join(projectRoot, source), destinationPath);
}

console.log(`Copied ${publicFiles.length} allowlisted website files into dist/.`);
