import { Command } from "commander";

class Calculator {
  add(a: number, b: number) {
    return a + b;
  }
}

export function calcCommand(program: Command) {
  program
    .command("calc <a> <b>")
    .description("Add two numbers")
    .action((a, b) => {
      const calculator = new Calculator();

      const result = calculator.add(Number(a), Number(b));

      console.log(`Result: ${result}`);
    });
}