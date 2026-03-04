import { Command } from "commander";

class TimeService {
  getTime() {
    return new Date().toLocaleString();
  }
}

export function timeCommand(program: Command) {
  program
    .command("time")
    .description("Show current time")
    .action(() => {
      const service = new TimeService();

      console.log(`Current Time: ${service.getTime()}`);
    });
}