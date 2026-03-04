"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.weatherCommand = weatherCommand;
const axios_1 = __importDefault(require("axios"));
const chalk_1 = __importDefault(require("chalk"));
class WeatherService {
    async getWeather(city) {
        const res = await axios_1.default.get(`https://wttr.in/${city}?format=j1`);
        return res.data;
    }
}
function weatherCommand(program) {
    program
        .command("weather <city>")
        .description("Get weather of a city")
        .action(async (city) => {
        const service = new WeatherService();
        const data = await service.getWeather(city);
        const temp = data.current_condition[0].temp_C;
        console.log(chalk_1.default.blue(`Weather in ${city}: ${temp}°C`));
    });
}
