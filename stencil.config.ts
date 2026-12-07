import { Config } from '@stencil/core';
import { loadEnv, resolvePort } from './scripts/env.mjs';

const env = loadEnv();
const port = resolvePort();

export const config: Config = {
  namespace: 'app',
  globalStyle: 'src/global/app.css',
  taskQueue: 'async',
  env: {
    VITE_APP_URL: env.VITE_APP_URL ?? `http://localhost:${port}`,
    VITE_API_BASE_URL: env.VITE_API_BASE_URL ?? 'http://localhost:8000/api',
  },
  devServer: {
    address: '0.0.0.0',
    port,
    openBrowser: false,
    reloadStrategy: 'pageReload',
  },
  outputTargets: [
    {
      type: 'www',
      serviceWorker: null,
      baseUrl: env.VITE_APP_URL ?? `http://localhost:${port}`,
    },
  ],
};
