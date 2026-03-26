export type InfraDep = "tokens" | "globals" | "provider" | "utils";

export interface RegistryFile {
  name: string;
  content: string;
}

export interface HtmlVariant {
  name: string;   // e.g. "solid (default)", "outline", "sm"
  html: string;   // HTML snippet (not a full document)
}

export interface RegistryComponent {
  name: string;
  category: string;
  description: string;
  infraDeps: InfraDep[];
  componentDeps: string[];
  npmDeps: string[];
  files: RegistryFile[];
  htmlVariants?: HtmlVariant[];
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
