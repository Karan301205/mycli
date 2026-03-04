"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const commander_1 = require("commander");
const greet_1 = require("./commands/greet");
const quote_1 = require("./commands/quote");
const weather_1 = require("./commands/weather");
const github_1 = require("./commands/github");
const calc_1 = require("./commands/calc");
const random_1 = require("./commands/random");
const time_1 = require("./commands/time");
const fileinfo_1 = require("./commands/fileinfo");
const joke_1 = require("./commands/joke");
const system_1 = require("./commands/system");
const program = new commander_1.Command();
program
    .name("mycli")
    .description("My custom CLI tool")
    .version("1.0.0");
(0, greet_1.greetCommand)(program);
(0, quote_1.quoteCommand)(program);
(0, weather_1.weatherCommand)(program);
(0, github_1.githubCommand)(program);
(0, calc_1.calcCommand)(program);
(0, random_1.randomCommand)(program);
(0, time_1.timeCommand)(program);
(0, fileinfo_1.fileInfoCommand)(program);
(0, joke_1.jokeCommand)(program);
(0, system_1.systemCommand)(program);
program.parse(process.argv);
