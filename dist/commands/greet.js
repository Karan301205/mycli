"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.greetCommand = greetCommand;
const chalk_1 = __importDefault(require("chalk"));
class Greeter {
    greet(name) {
        console.log(chalk_1.default.green(`Hello ${name}! 👋`));
    }
}
function greetCommand(program) {
    program
        .command("greet <name>")
        .description("Greet a user")
        .action((name) => {
        const greeter = new Greeter();
        greeter.greet(name);
    });
}
