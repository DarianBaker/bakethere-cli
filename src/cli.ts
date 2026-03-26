import { program } from "commander";
import { listCommand } from "./commands/list";
import { initCommand } from "./commands/init";
import { addCommand } from "./commands/add";
import { exportCommand } from "./commands/export";

program
  .name("bakethere")
  .description("Add BakeThere components to your project")
  .version("0.1.0");

program.addCommand(listCommand);
program.addCommand(initCommand);
program.addCommand(addCommand);
program.addCommand(exportCommand);

program.parse();
