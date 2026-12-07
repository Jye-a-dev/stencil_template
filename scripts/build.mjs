import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';
import { ROOT_DIR } from './env.mjs';

const tailwindCli = resolve(ROOT_DIR, 'node_modules/@tailwindcss/cli/dist/index.mjs');
const stencilCli = resolve(ROOT_DIR, 'node_modules/@stencil/core/bin/stencil');

const tailwindResult = spawnSync(
  process.execPath,
  [tailwindCli, '-i', 'src/styles/tailwind.css', '-o', 'src/global/app.css', '--minify'],
  { cwd: ROOT_DIR, stdio: 'inherit' },
);
if (tailwindResult.status !== 0) {
  process.exit(tailwindResult.status ?? 1);
}

const stencilResult = spawnSync(process.execPath, [stencilCli, 'build'], {
  cwd: ROOT_DIR,
  stdio: 'inherit',
});
process.exit(stencilResult.status ?? 0);
