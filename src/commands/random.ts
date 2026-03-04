import { Command } from "commander";

class RandomGenerator {
  generate() {
    return Math.floor(Math.random() * 100);
  }
}

export function randomCommand(program: Command) {
  program
    .command("random")
    .description("Generate random number")
    .action(() => {
      const generator = new RandomGenerator();

      console.log(`Random Number: ${generator.generate()}`);
    });
}