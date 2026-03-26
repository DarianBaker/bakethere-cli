interface RewriteConfig {
  componentsAlias: string;
  aliases: { utils: string };
}

/**
 * Rewrites relative BakeThere internal imports to use the user's configured aliases.
 *
 * Rules (applied in order):
 * 1. ../../provider or ../provider → {componentsAlias}/BakeThereProvider
 * 1.5. ../../types or ../types → {componentsAlias}/BakeThereProvider
 *      (BtTheme + BtBaseProps are inlined in BakeThereProvider, not a separate types file)
 * 2. @/lib/utils → {aliases.utils}
 * 3. Any remaining ../../<anything> or ../<anything> → {componentsAlias}/<lastSegmentPascalCase>
 * 4. Same-directory imports (./...) are left unchanged.
 */
export function rewriteImports(source: string, config: RewriteConfig): string {
  const { componentsAlias, aliases } = config;

  // Rule 1: provider import (must run before generic rule 3)
  let result = source.replace(
    /from\s+"\.\.\/\.\.\/provider"|from\s+'\.\.\/\.\.\/provider'/g,
    `from "${componentsAlias}/BakeThereProvider"`
  );
  result = result.replace(
    /from\s+"\.\.\/provider"|from\s+'\.\.\/provider'/g,
    `from "${componentsAlias}/BakeThereProvider"`
  );

  // Rule 1.5: ../../types or ../types → componentsAlias/BakeThereProvider
  // BtTheme + BtBaseProps are inlined in BakeThereProvider, not a separate types file
  result = result.replace(
    /from\s+"\.\.\/\.\.\/types"|from\s+'\.\.\/\.\.\/types'/g,
    `from "${componentsAlias}/BakeThereProvider"`
  );
  result = result.replace(
    /from\s+"\.\.\/types"|from\s+'\.\.\/types'/g,
    `from "${componentsAlias}/BakeThereProvider"`
  );

  // Rule 2: @/lib/utils alias
  if (aliases.utils !== "@/lib/utils") {
    result = result.replace(
      /from\s+"@\/lib\/utils"|from\s+'@\/lib\/utils'/g,
      `from "${aliases.utils}"`
    );
  }

  // Rule 3: any remaining ../../<path> or ../<path> (not ./...)
  // Capitalizes the last path segment so it matches the PascalCase file names (Button.tsx, Card.tsx, etc.)
  result = result.replace(
    /from\s+["'](\.\.\/\.\.\/|\.\.\/)[^"']+["']/g,
    (match) => {
      const pathMatch = match.match(/["'](\.\.\/\.\.\/|\.\.\/)(.*?)["']/);
      if (!pathMatch) return match;
      const segments = pathMatch[2].split("/");
      const raw = segments[segments.length - 1];
      const pascalSegment = raw.charAt(0).toUpperCase() + raw.slice(1);
      return `from "${componentsAlias}/${pascalSegment}"`;
    }
  );

  return result;
}
