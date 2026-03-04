import { Command } from "commander";
import axios from "axios";

class GithubService {
  async getUser(username: string) {
    const res = await axios.get(`https://api.github.com/users/${username}`);
    return res.data;
  }
}

export function githubCommand(program: Command) {
  program
    .command("github <username>")
    .description("Get GitHub user info")
    .action(async (username) => {
      const service = new GithubService();
      const user: any = await service.getUser(username);

      console.log(`User: ${user.login}`);
      console.log(`Followers: ${user.followers}`);
      console.log(`Public repos: ${user.public_repos}`);
    });
}