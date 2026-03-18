import { Command } from "commander";

export const listCommand = new Command("list")
  .description("List all available BakeThere components")
  .action(() => {
    console.log("list - coming soon");
  });
