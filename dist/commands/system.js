"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.systemCommand = systemCommand;
const os_1 = __importDefault(require("os"));
class SystemService {
    getInfo() {
        return {
            platform: os_1.default.platform(),
            cpu: os_1.default.cpus().length,
            memory: os_1.default.totalmem() / 1024 / 1024 / 1024
        };
    }
}
function systemCommand(program) {
    program
        .command("system")
        .description("Show system info")
        .action(() => {
        const service = new SystemService();
        const info = service.getInfo();
        console.log(`Platform: ${info.platform}`);
        console.log(`CPU Cores: ${info.cpu}`);
        console.log(`Memory: ${info.memory.toFixed(2)} GB`);
    });
}
