import { Command } from "commander";
import os from "os";

class SystemService {
  getInfo() {
    return {
      platform: os.platform(),
      cpu: os.cpus().length,
      memory: os.totalmem() / 1024 / 1024 / 1024
    };
  }
}

export function systemCommand(program: Command) {
  program
    .command("system")
    .description("Show system info")
    .action(() => {
      const service = new SystemService();

      const info = service.getInfo();

      console.log(`Platform: ${info.platform}`);
      console.log(`CPU Cores: ${info.cpu}`);
      console.log(`Memory: ${info.memory.toFixed(2)} GB`);
    });
}