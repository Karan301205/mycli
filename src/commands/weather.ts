import { Command } from "commander";
import axios from "axios";
import chalk from "chalk";

class WeatherService {
  async getWeather(city: string) {
    const res = await axios.get(`https://wttr.in/${city}?format=j1`);
    return res.data;
  }
}

export function weatherCommand(program: Command) {
  program
    .command("weather <city>")
    .description("Get weather of a city")
    .action(async (city) => {
      const service = new WeatherService();
      const data: any = await service.getWeather(city);

      const temp = data.current_condition[0].temp_C;

      console.log(chalk.blue(`Weather in ${city}: ${temp}°C`));
    });
}