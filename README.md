# BakeThere CLI

Add BakeThere components to your project.

## Usage

```sh
npx bakethere add button
npx bakethere add card dialog toast
```

## Commands

### `npx bakethere init`

Initialize BakeThere in your project. Creates `bakethere.json` and copies shared infrastructure files (tokens, globals CSS, provider, utils).

### `npx bakethere add [components...]`

Add one or more components. If no component names are given, an interactive picker is shown.

Options:
- `--overwrite` / `-o` — overwrite existing files
- `--path <dir>` — write component files to this directory instead of the configured one
- `--yes` / `-y` — skip prompts, use defaults

### `npx bakethere list`

Show all available components grouped by category.

## Setup

After running `init`, add these imports to your `globals.css`:

```css
@import './src/styles/bakethere-tokens.css';
@import './src/styles/bakethere-globals.css';
```

Then wrap your app in `<BakeThereProvider>`:

```tsx
import { BakeThereProvider } from '@/components/ui/BakeThereProvider';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <BakeThereProvider defaultTheme="dark">
          {children}
        </BakeThereProvider>
      </body>
    </html>
  );
}
```

## Components

Primitives: button, button-group, input, label, checkbox, toggle, text, textarea, radio, slider, select

Display: card, badge, avatar, separator, skeleton, stat, empty, alert, progress

Overlay: dialog, tooltip, toast, popover

Navigation: dropdown-menu, tabs, accordion, breadcrumb

Data: table

Layout: sidebar, header

## Themes

BakeThere ships with three themes: `dark`, `warm`, `plain`. Pass `defaultTheme` to `BakeThereProvider`.
