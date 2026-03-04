"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.githubCommand = githubCommand;
const axios_1 = __importDefault(require("axios"));
class GithubService {
    async getUser(username) {
        const res = await axios_1.default.get(`https://api.github.com/users/${username}`);
        return res.data;
    }
}
function githubCommand(program) {
    program
        .command("github <username>")
        .description("Get GitHub user info")
        .action(async (username) => {
        const service = new GithubService();
        const user = await service.getUser(username);
        console.log(`User: ${user.login}`);
        console.log(`Followers: ${user.followers}`);
        console.log(`Public repos: ${user.public_repos}`);
    });
}
