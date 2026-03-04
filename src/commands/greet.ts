import { Command } from "commander";
import chalk from "chalk";

class Greeter {
  greet(name: string) {
    console.log(chalk.green(`Hello ${name}! 👋`));
  }
}

export function greetCommand(program: Command) {
  program
    .command("greet <name>")
    .description("Greet a user")
    .action((name) => {
      const greeter = new Greeter();
      greeter.greet(name);
    });
}