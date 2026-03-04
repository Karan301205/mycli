"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.timeCommand = timeCommand;
class TimeService {
    getTime() {
        return new Date().toLocaleString();
    }
}
function timeCommand(program) {
    program
        .command("time")
        .description("Show current time")
        .action(() => {
        const service = new TimeService();
        console.log(`Current Time: ${service.getTime()}`);
    });
}
