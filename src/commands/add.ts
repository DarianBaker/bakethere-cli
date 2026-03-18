import { Command } from "commander";

export const addCommand = new Command("add")
  .description("Add one or more BakeThere components to your project")
  .argument("[components...]", "Component names to add")
  .option("-o, --overwrite", "Overwrite existing files", false)
  .option("--path <dir>", "Override output directory for component files")
  .option("-y, --yes", "Skip prompts and use defaults", false)
  .action(async (components: string[]) => {
    console.log("add - coming soon", components);
  });
