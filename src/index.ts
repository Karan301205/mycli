

import { Command } from "commander";

import { greetCommand } from "./commands/greet";
import { quoteCommand } from "./commands/quote";
import { weatherCommand } from "./commands/weather";
import { githubCommand } from "./commands/github";
import { calcCommand } from "./commands/calc";
import { randomCommand } from "./commands/random";
import { timeCommand } from "./commands/time";
import { fileInfoCommand } from "./commands/fileinfo";
import { jokeCommand } from "./commands/joke";
import { systemCommand } from "./commands/system";
const program = new Command();

program
  .name("mycli")
  .description("My custom CLI tool")
  .version("1.0.0");

greetCommand(program);
quoteCommand(program);
weatherCommand(program);
githubCommand(program);
calcCommand(program);
randomCommand(program);
timeCommand(program);
fileInfoCommand(program);
jokeCommand(program);
systemCommand(program);

program.parse(process.argv);