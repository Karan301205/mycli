"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.randomCommand = randomCommand;
class RandomGenerator {
    generate() {
        return Math.floor(Math.random() * 100);
    }
}
function randomCommand(program) {
    program
        .command("random")
        .description("Generate random number")
        .action(() => {
        const generator = new RandomGenerator();
        console.log(`Random Number: ${generator.generate()}`);
    });
}
