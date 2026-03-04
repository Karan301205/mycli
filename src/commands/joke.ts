import { Command } from "commander";
import chalk from "chalk";
import axios from "axios";

class JokeService {
  async getJoke() {
    const res: any = await axios.get("https://official-joke-api.appspot.com/random_joke");
    return res.data;
  }
}

export function jokeCommand(program: Command) {
  program
    .command("joke")
    .description("Get random joke")
    .action(async () => {
      const service = new JokeService();

      const joke: any = await service.getJoke();

      console.log(chalk.yellow(joke.setup));
      console.log(chalk.green(joke.punchline));
    });
}