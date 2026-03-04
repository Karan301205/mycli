"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.quoteCommand = quoteCommand;
const axios_1 = __importDefault(require("axios"));
class QuoteService {
    async getQuote() {
        const res = await axios_1.default.get("https://zenquotes.io/api/random");
        return res.data[0];
    }
}
function quoteCommand(program) {
    program
        .command("quote")
        .description("Get a random quote")
        .action(async () => {
        const service = new QuoteService();
        const quote = await service.getQuote();
        console.log(`"${quote.q}"`);
        console.log(`- ${quote.a}`);
    });
}
