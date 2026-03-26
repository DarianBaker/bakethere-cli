import { Command } from "commander";
import { intro, outro, log } from "@clack/prompts";
import { categories } from "../registry";

export const listCommand = new Command("list")
  .description("List all available BakeThere components")
  .action(() => {
    intro("BakeThere Components");
    for (const [category, names] of Object.entries(categories)) {
      const label = category.charAt(0).toUpperCase() + category.slice(1);
      log.message(`${label.padEnd(12)} ${names.join("  ")}`);
    }
    outro("Run 'bakethere add <name>' to add a component.");
  });
