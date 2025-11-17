import { spawn } from "child_process";

const DEFAULT_DATABASE_URL = "postgres://postgres:postgres@localhost:5432/saloonbook_dev";
const DEFAULT_SESSION_SECRET = "dev-secret";

if (!process.env.DATABASE_URL) {
  process.env.DATABASE_URL = DEFAULT_DATABASE_URL;
}

if (!process.env.SESSION_SECRET) {
  process.env.SESSION_SECRET = DEFAULT_SESSION_SECRET;
}

if (!process.env.NODE_ENV) {
  process.env.NODE_ENV = "development";
}

const child = spawn("tsx", ["server/index.ts"], {
  stdio: "inherit",
  env: process.env,
});

child.on("exit", (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }
  process.exit(code ?? 0);
});
