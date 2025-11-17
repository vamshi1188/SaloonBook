import { spawnSync } from "child_process";

function run(command, args, options) {
  const result = spawnSync(command, args, { stdio: "inherit", ...options });
  if (result.error) {
    if (result.error.code === "ENOENT") {
      console.error(`Command not found: ${command}. Please install Docker before continuing.`);
      process.exit(1);
    }
    throw result.error;
  }
  return result.status ?? 0;
}

const dockerInfoStatus = spawnSync("docker", ["info"], {
  stdio: "ignore",
});

if (dockerInfoStatus.status !== 0) {
  console.error("Docker daemon is not running. Start Docker (e.g. `sudo systemctl start docker` on Linux or open Docker Desktop) and retry.");
  process.exit(dockerInfoStatus.status ?? 1);
}

const composeStatus = run("docker", ["compose", "up", "-d", "--remove-orphans", "db"]);

process.exit(composeStatus);
