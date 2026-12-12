import { cpSync, mkdirSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
execFileSync('npm', ['run', 'build'], { stdio: 'inherit' });
const output = 'vercel-dist';
rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });
for (const folder of ['html', 'css', 'javascript', 'react-dist']) {
  cpSync(folder, output + '/' + folder, { recursive: true });
}
