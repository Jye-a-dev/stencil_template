import { spawn, spawnSync } from 'node:child_process';
import { resolve } from 'node:path';
import { ROOT_DIR, resolvePort } from './env.mjs';

const tailwindCli = resolve(ROOT_DIR, 'node_modules/@tailwindcss/cli/dist/index.mjs');
const stencilCli = resolve(ROOT_DIR, 'node_modules/@stencil/core/bin/stencil');

const tailwindArgs = ['-i', 'src/styles/tailwind.css', '-o', 'src/global/app.css'];
const port = resolvePort();

const initialCss = spawnSync(process.execPath, [tailwindCli, ...tailwindArgs], {
  cwd: ROOT_DIR,
  stdio: 'inherit',
});
if (initialCss.status !== 0) {
  process.exit(initialCss.status ?? 1);
}

console.log(`Starting Stencil dev server on http://0.0.0.0:${port} (http://localhost:${port})`);

const tailwindWatcher = spawn(process.execPath, [tailwindCli, ...tailwindArgs, '--watch'], {
  cwd: ROOT_DIR,
  stdio: 'inherit',
});

const stencilProcess = spawn(
  process.execPath,
  [stencilCli, 'build', '--dev', '--watch', '--serve'],
  {
    cwd: ROOT_DIR,
    env: { ...process.env, PORT: String(port) },
    stdio: 'inherit',
  },
);

let shuttingDown = false;
function shutdown(code = 0) {
  if (shuttingDown) {
    return;
  }
  shuttingDown = true;
  if (!tailwindWatcher.killed) {
    tailwindWatcher.kill();
  }
  if (!stencilProcess.killed) {
    stencilProcess.kill();
  }
  process.exit(code);
}

process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));

tailwindWatcher.on('exit', (code) => {
  if (!shuttingDown && code !== 0) {
    shutdown(code ?? 1);
  }
});

stencilProcess.on('exit', (code) => {
  shutdown(code ?? 0);
});
