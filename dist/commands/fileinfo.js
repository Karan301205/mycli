"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.fileInfoCommand = fileInfoCommand;
const fs_1 = __importDefault(require("fs"));
class FileService {
    getInfo(file) {
        const stats = fs_1.default.statSync(file);
        return stats.size;
    }
}
function fileInfoCommand(program) {
    program
        .command("fileinfo <file>")
        .description("Get file size")
        .action((file) => {
        const service = new FileService();
        const size = service.getInfo(file);
        console.log(`File Size: ${size} bytes`);
    });
}
