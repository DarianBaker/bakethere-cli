export type InfraDep = "tokens" | "globals" | "provider" | "utils";

export interface RegistryFile {
  name: string;
  content: string;
}

export interface RegistryComponent {
  name: string;
  category: string;
  description: string;
  infraDeps: InfraDep[];
  componentDeps: string[];
  npmDeps: string[];
  files: RegistryFile[];
}

export interface InfraFile {
  name: string;
  content: string;
}

export interface BakethereConfig {
  componentsDir: string;
  componentsAlias: string;
  stylesDir: string;
  aliases: {
    utils: string;
  };
}
