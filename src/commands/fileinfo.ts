import { Command } from "commander";
import fs from "fs";

class FileService {
  getInfo(file: string) {
    const stats = fs.statSync(file);
    return stats.size;
  }
}

export function fileInfoCommand(program: Command) {
  program
    .command("fileinfo <file>")
    .description("Get file size")
    .action((file) => {
      const service = new FileService();

      const size = service.getInfo(file);

      console.log(`File Size: ${size} bytes`);
    });
}