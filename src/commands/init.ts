import { Command } from "commander";

export const initCommand = new Command("init")
  .description("Initialize BakeThere in your project")
  .action(async () => {
    console.log("init - coming soon");
  });
