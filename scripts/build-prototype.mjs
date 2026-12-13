import { spawnSync } from 'node:child_process';

const result = spawnSync('npx', ['astro', 'build'], {
  stdio: 'inherit',
  shell: true,
  env: {
    ...process.env,
    PUBLIC_SHOW_PROTOTYPE_SLOTS: 'true',
  },
});

process.exit(result.status ?? 1);
