import { Command } from "commander";
import axios from "axios";

class QuoteService {
  async getQuote() {
    const res: any = await axios.get("https://zenquotes.io/api/random");
    return res.data[0];
  }
}

export function quoteCommand(program: Command) {
  program
    .command("quote")
    .description("Get a random quote")
    .action(async () => {
      const service = new QuoteService();
      const quote: any = await service.getQuote();

      console.log(`"${quote.q}"`);
      console.log(`- ${quote.a}`);
    });
}