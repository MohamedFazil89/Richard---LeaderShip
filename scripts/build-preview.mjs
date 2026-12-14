import { spawnSync } from 'node:child_process';

const env = {
  ...process.env,
  ALLOW_PLACEHOLDERS: 'true',
};

const check = spawnSync('node', ['scripts/check-content.mjs'], {
  stdio: 'inherit',
  shell: true,
  env,
});

if (check.status !== 0) {
  process.exit(check.status ?? 1);
}

const build = spawnSync('npx', ['astro', 'build'], {
  stdio: 'inherit',
  shell: true,
  env,
});

process.exit(build.status ?? 1);
