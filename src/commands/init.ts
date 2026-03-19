import { Command } from "commander";
import { intro, outro, text, log, spinner } from "@clack/prompts";
import { join } from "path";
import { mkdirSync } from "fs";
import { hasConfig, writeConfig } from "../lib/config";
import { detectProject } from "../lib/detect";
import { copyFiles } from "../lib/copy";
import { infra } from "../registry/infra";
import type { BakethereConfig } from "../types";

export const initCommand = new Command("init")
  .description("Initialize BakeThere in your project")
  .option("-y, --yes", "Skip prompts and use defaults", false)
  .action(async (options: { yes: boolean }) => {
    const cwd = process.cwd();

    intro("BakeThere Init");

    if (hasConfig(cwd)) {
      log.warn("bakethere.json already exists. Remove it to re-initialize.");
      process.exit(0);
    }

    const detected = detectProject(cwd);
    const defaultComponentsDir = detected.hasSrcDir ? "src/components/ui" : "components/ui";
    const defaultStylesDir = detected.hasSrcDir ? "src/styles" : "styles";

    let componentsDir = defaultComponentsDir;
    let componentsAlias = "@/components/ui";
    let stylesDir = defaultStylesDir;
    let utilsAlias = "@/lib/utils";

    if (!options.yes) {
      const inputComponentsDir = await text({
        message: "Where should components be installed?",
        placeholder: defaultComponentsDir,
        defaultValue: defaultComponentsDir,
      });
      if (typeof inputComponentsDir === "string") componentsDir = inputComponentsDir;

      const inputAlias = await text({
        message: "What is the TypeScript alias for the components directory?",
        placeholder: "@/components/ui",
        defaultValue: "@/components/ui",
      });
      if (typeof inputAlias === "string") componentsAlias = inputAlias;

      const inputStylesDir = await text({
        message: "Where should styles be installed?",
        placeholder: defaultStylesDir,
        defaultValue: defaultStylesDir,
      });
      if (typeof inputStylesDir === "string") stylesDir = inputStylesDir;

      const inputUtils = await text({
        message: "What is your utils import alias?",
        placeholder: "@/lib/utils",
        defaultValue: "@/lib/utils",
      });
      if (typeof inputUtils === "string") utilsAlias = inputUtils;
    }

    const config: BakethereConfig = {
      componentsDir,
      componentsAlias,
      stylesDir,
      aliases: { utils: utilsAlias },
    };

    // Write config
    const s = spinner();
    s.start("Writing bakethere.json");
    writeConfig(cwd, config);
    s.stop("bakethere.json created");

    // Copy infra files
    mkdirSync(join(cwd, stylesDir), { recursive: true });
    mkdirSync(join(cwd, componentsDir), { recursive: true });

    const stylesFiles = [infra.tokens, infra.globals];
    const componentFiles = [infra.provider];
    const utilsFiles = detected.hasUtils ? [] : [infra.utils];
    const utilsDir = detected.hasSrcDir ? "src/lib" : "lib";

    s.start("Copying infrastructure files");
    copyFiles(stylesFiles, join(cwd, stylesDir));
    copyFiles(componentFiles, join(cwd, componentsDir));
    if (utilsFiles.length > 0) {
      mkdirSync(join(cwd, utilsDir), { recursive: true });
      copyFiles(utilsFiles, join(cwd, utilsDir));
    }
    s.stop("Infrastructure files copied");

    outro(`Done! Next steps:
  1. Add to your globals.css:
       @import './${stylesDir}/bakethere-tokens.css';
       @import './${stylesDir}/bakethere-globals.css';
  2. Wrap your app in <BakeThereProvider> from '${componentsAlias}/BakeThereProvider'
  3. Run 'bakethere add <component>' to add components`);
  });
