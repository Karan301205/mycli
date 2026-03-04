"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calcCommand = calcCommand;
class Calculator {
    add(a, b) {
        return a + b;
    }
}
function calcCommand(program) {
    program
        .command("calc <a> <b>")
        .description("Add two numbers")
        .action((a, b) => {
        const calculator = new Calculator();
        const result = calculator.add(Number(a), Number(b));
        console.log(`Result: ${result}`);
    });
}
