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
    const s1 = spinner();
    s1.start("Writing bakethere.json");
    try {
      writeConfig(cwd, config);
    } catch (err) {
      s1.stop("Failed to write bakethere.json");
      log.error(String(err));
      process.exit(1);
    }
    s1.stop("bakethere.json created");

    // Copy infra files
    mkdirSync(join(cwd, stylesDir), { recursive: true });
    mkdirSync(join(cwd, componentsDir), { recursive: true });

    const stylesFiles = [infra.tokens, infra.globals];
    const componentFiles = [infra.provider];
    const utilsFiles = detected.hasUtils ? [] : [infra.utils];
    const utilsDir = detected.hasSrcDir ? "src/lib" : "lib";

    const s2 = spinner();
    s2.start("Copying infrastructure files");
    let infraErrors = false;
    const allInfraResults = [
      ...copyFiles(stylesFiles, join(cwd, stylesDir)),
      ...copyFiles(componentFiles, join(cwd, componentsDir)),
      ...(utilsFiles.length > 0
        ? (() => { mkdirSync(join(cwd, utilsDir), { recursive: true }); return copyFiles(utilsFiles, join(cwd, utilsDir)); })()
        : []),
    ];
    s2.stop("Infrastructure files copied");

    for (const r of allInfraResults) {
      if (r.error) {
        log.error(`Failed to write ${r.path}: ${r.error}`);
        infraErrors = true;
      }
    }

    if (infraErrors) {
      outro("Done with errors. Some infrastructure files may not have been written.");
      process.exit(1);
    }

    outro(`Done! Next steps:
  1. Add to your globals.css:
       @import '${stylesDir}/bakethere-tokens.css';
       @import '${stylesDir}/bakethere-globals.css';
  2. Wrap your app in <BakeThereProvider> from '${componentsAlias}/BakeThereProvider'
  3. Run 'bakethere add <component>' to add components`);
  });
