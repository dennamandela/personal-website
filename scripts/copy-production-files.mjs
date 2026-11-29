import { access, copyFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outputRoot = path.join(projectRoot, 'dist');
const publicFiles = [
  ['index.html', 'index.html'],
  ['projects/devops-toolkit/index.html', 'projects/devops-toolkit/index.html'],
  ['projects/cicd-release-engineering/index.html', 'projects/cicd-release-engineering/index.html'],
  ['projects/monitoring-observability/index.html', 'projects/monitoring-observability/index.html'],
  ['projects/backup-recovery-documentation/index.html', 'projects/backup-recovery-documentation/index.html'],
  ['assets/images/devops-toolkit-architecture.svg', 'assets/images/devops-toolkit-architecture.svg'],
  ['css/case-study.css', 'css/case-study.css'],
  ['js/main.js', 'js/main.js'],
  ['assets/images/favicon.svg', 'assets/images/favicon.svg'],
  ['assets/images/social-preview.svg', 'assets/images/social-preview.svg'],
  ['assets/images/devops-toolkit-preview.svg', 'assets/images/devops-toolkit-preview.svg'],
  ['assets/images/p1-cicd-pipeline.svg', 'assets/images/p1-cicd-pipeline.svg'],
  ['assets/images/p1-blue-green.svg', 'assets/images/p1-blue-green.svg'],
  ['assets/images/p1-multi-architecture.svg', 'assets/images/p1-multi-architecture.svg'],
  ['assets/images/p1-release-workflow.svg', 'assets/images/p1-release-workflow.svg'],
  ['assets/images/p2-prometheus-monitoring.svg', 'assets/images/p2-prometheus-monitoring.svg'],
  ['assets/images/p2-alertmanager-flow.svg', 'assets/images/p2-alertmanager-flow.svg'],
  ['assets/images/p2-centralized-logging.svg', 'assets/images/p2-centralized-logging.svg'],
  ['assets/images/p2-promtail-alloy-migration.svg', 'assets/images/p2-promtail-alloy-migration.svg'],
  ['assets/images/p3-backup-architecture.svg', 'assets/images/p3-backup-architecture.svg'],
  ['assets/images/p3-storage-flow.svg', 'assets/images/p3-storage-flow.svg'],
  ['assets/images/p3-backup-verification.svg', 'assets/images/p3-backup-verification.svg'],
  ['assets/images/p3-recovery-procedure.svg', 'assets/images/p3-recovery-procedure.svg'],
];

await access(path.join(outputRoot, 'css', 'app.css'));

for (const [source, destination] of publicFiles) {
  const destinationPath = path.join(outputRoot, destination);
  await mkdir(path.dirname(destinationPath), { recursive: true });
  await copyFile(path.join(projectRoot, source), destinationPath);
}

console.log(`Copied ${publicFiles.length} allowlisted website files into dist/.`);
