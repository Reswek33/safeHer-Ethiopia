import { spawnSync } from "node:child_process";
import { rmSync } from "node:fs";
import { resolve } from "node:path";

// Wipe Nitro/TanStack build caches so a previous NODE_ENV=development build cannot linger in Vercel cache.
for (const cacheDir of ["node_modules/.nitro", ".nitro", ".tanstack", ".output"]) {
  rmSync(resolve(process.cwd(), cacheDir), { recursive: true, force: true });
}

const viteBin = resolve(process.cwd(), "node_modules/vite/bin/vite.js");
const result = spawnSync(
  process.execPath,
  [viteBin, "build", ...process.argv.slice(2)],
  {
    stdio: "inherit",
    env: {
      ...process.env,
      NODE_ENV: "production",
    },
  },
);

process.exit(result.status ?? 1);
