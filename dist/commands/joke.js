"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.jokeCommand = jokeCommand;
const chalk_1 = __importDefault(require("chalk"));
const axios_1 = __importDefault(require("axios"));
class JokeService {
    async getJoke() {
        const res = await axios_1.default.get("https://official-joke-api.appspot.com/random_joke");
        return res.data;
    }
}
function jokeCommand(program) {
    program
        .command("joke")
        .description("Get random joke")
        .action(async () => {
        const service = new JokeService();
        const joke = await service.getJoke();
        console.log(chalk_1.default.yellow(joke.setup));
        console.log(chalk_1.default.green(joke.punchline));
    });
}
