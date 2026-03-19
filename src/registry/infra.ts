import type { InfraFile, InfraDep } from "../types";

// Content sourced from: C:\Users\daria.THE_FLASH\OneDrive\Desktop\BakeThere\bakethere\src\styles\bakethere\tokens.css
const tokensCssContent = `[data-bt-theme="dark"] {
  /* Backgrounds */
  --bt-bg-base:       #15151E;
  --bt-bg-surface:    #2A2B3C;
  --bt-bg-elevated:   #232336;
  --bt-bg-overlay:    #1E1E2E;
  --bt-bg-muted:      #28283A;

  /* Text */
  --bt-text-primary:  #EDEDED;
  --bt-text-secondary:#ADADBF;
  --bt-text-muted:    #7E7E99;
  --bt-text-inverse:  #15151E;

  /* Accent (teal) */
  --bt-accent:        #5EDEC6;
  --bt-accent-hover:  #4DCCB3;
  --bt-accent-muted:  rgba(94,222,198,0.15);

  /* Borders */
  --bt-border:        #393951;
  --bt-border-focus:  #5EDEC6;
  --bt-border-muted:  #2F2F44;

  /* Ring */
  --bt-ring:          rgba(94,222,198,0.45);

  /* Semantic */
  --bt-destructive:        #F87171;
  --bt-destructive-bg:     rgba(248,113,113,0.15);
  --bt-success:            #4ADE80;
  --bt-warning:            #FBBF24;

  /* Interactive */
  --bt-hover-bg:           rgba(255,255,255,0.05);
  --bt-active-bg:          rgba(94,222,198,0.12);
  --bt-disabled-opacity:   0.4;

  /* Shadows */
  --bt-shadow-sm:  0 1px 3px rgba(0,0,0,0.5);
  --bt-shadow-md:  0 4px 12px rgba(0,0,0,0.6);
  --bt-shadow-lg:  0 8px 32px rgba(0,0,0,0.7);

  /* Skeleton */
  --bt-skeleton-base:      #252535;
  --bt-skeleton-highlight: #393951;

  /* Radius */
  --bt-radius-sm:   0.25rem;
  --bt-radius-md:   0.5rem;
  --bt-radius-lg:   0.75rem;
  --bt-radius-full: 9999px;
}

[data-bt-theme="warm"] {
  /* Backgrounds — sourdough crumb interior: warm cream with blue undertones */
  --bt-bg-base:       #EEF0F8;
  --bt-bg-surface:    #F4F2FB;
  --bt-bg-elevated:   #F9F8FE;
  --bt-bg-overlay:    #EAECF5;
  --bt-bg-muted:      #E5E4F2;

  /* Text — dark navy to medium slate */
  --bt-text-primary:  #1E2140;
  --bt-text-secondary:#484E6E;
  --bt-text-muted:    #8890B0;
  --bt-text-inverse:  #FFFFFF;

  /* Accent — dusty periwinkle blue */
  --bt-accent:        #5573B8;
  --bt-accent-hover:  #4260A3;
  --bt-accent-muted:  rgba(85,115,184,0.15);

  /* Borders — soft blue-grey */
  --bt-border:        #BFC5DC;
  --bt-border-focus:  #5573B8;
  --bt-border-muted:  #D4D8EC;
  --bt-ring:          rgba(85,115,184,0.4);

  /* Semantic */
  --bt-destructive:        #C44B4B;
  --bt-destructive-bg:     rgba(196,75,75,0.1);
  --bt-success:            #3A8F5A;
  --bt-warning:            #A07020;

  /* Interactive */
  --bt-hover-bg:           rgba(85,115,184,0.06);
  --bt-active-bg:          rgba(85,115,184,0.12);
  --bt-disabled-opacity:   0.4;

  /* Shadows */
  --bt-shadow-sm:  0 1px 3px rgba(30,33,64,0.1);
  --bt-shadow-md:  0 4px 12px rgba(30,33,64,0.12);
  --bt-shadow-lg:  0 8px 32px rgba(30,33,64,0.16);

  /* Skeleton */
  --bt-skeleton-base:      #D4D8EC;
  --bt-skeleton-highlight: #F4F2FB;

  /* Radius */
  --bt-radius-sm:   0.375rem;
  --bt-radius-md:   0.625rem;
  --bt-radius-lg:   1rem;
  --bt-radius-full: 9999px;
}

[data-bt-theme="plain"] {
  --bt-bg-base:       #FFFFFF;
  --bt-bg-surface:    #F9F9F9;
  --bt-bg-elevated:   #F2F2F2;
  --bt-bg-overlay:    #FAFAFA;
  --bt-bg-muted:      #EEEEEE;

  --bt-text-primary:  #0A0A0A;
  --bt-text-secondary:#404040;
  --bt-text-muted:    #888888;
  --bt-text-inverse:  #FFFFFF;

  --bt-accent:        #0A0A0A;
  --bt-accent-hover:  #333333;
  --bt-accent-muted:  #E8E8E8;

  --bt-border:        #C0C0C0;
  --bt-border-focus:  #0A0A0A;
  --bt-border-muted:  #D8D8D8;
  --bt-ring:          rgba(10,10,10,0.25);

  --bt-destructive:        #DC2626;
  --bt-destructive-bg:     rgba(220,38,38,0.12);
  --bt-success:            #16A34A;
  --bt-warning:            #CA8A04;

  --bt-hover-bg:           rgba(0,0,0,0.04);
  --bt-active-bg:          rgba(0,0,0,0.08);
  --bt-disabled-opacity:   0.55;

  --bt-shadow-sm:  0 1px 3px rgba(0,0,0,0.14);
  --bt-shadow-md:  0 4px 12px rgba(0,0,0,0.12);
  --bt-shadow-lg:  0 8px 32px rgba(0,0,0,0.15);

  /* Skeleton */
  --bt-skeleton-base:      #D4D4D4;
  --bt-skeleton-highlight: #F5F5F5;

  --bt-radius-sm:   0.25rem;
  --bt-radius-md:   0.375rem;
  --bt-radius-lg:   0.5rem;
  --bt-radius-full: 9999px;
}
`;

// BakeThere-specific global CSS
// Sourced from: C:\Users\daria.THE_FLASH\OneDrive\Desktop\BakeThere\bakethere\src\app\globals.css
// Extract ONLY the BakeThere-specific parts (everything below :root, excluding Geist font references)
const bakethereGlobalsContent = `/* BakeThere Global Styles — import in your globals.css */

::backdrop { background: rgba(0,0,0,0.5); backdrop-filter: blur(4px); }
dialog { position: fixed; inset: 0; margin: auto; }

[data-bt-tooltip] {
  position: absolute;
  z-index: 50;
  opacity: 0;
  pointer-events: none;
  background: var(--bt-bg-elevated);
  color: var(--bt-text-primary);
  padding: 0.375rem 0.625rem;
  border-radius: var(--bt-radius-sm);
  font-size: 0.75rem;
  white-space: nowrap;
  transition: opacity 0.15s;
}

.bt-tooltip-wrapper:hover [data-bt-tooltip],
.bt-tooltip-wrapper:focus-within [data-bt-tooltip] {
  opacity: 1;
}

[data-bt-tooltip][data-side="top"]    { bottom: calc(100% + 6px); left: 50%; transform: translateX(-50%); }
[data-bt-tooltip][data-side="bottom"] { top: calc(100% + 6px);    left: 50%; transform: translateX(-50%); }
[data-bt-tooltip][data-side="left"]   { right: calc(100% + 6px);  top: 50%;  transform: translateY(-50%); }
[data-bt-tooltip][data-side="right"]  { left: calc(100% + 6px);   top: 50%;  transform: translateY(-50%); }

/* Themed scrollbar */
::-webkit-scrollbar { width: 6px; height: 6px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: var(--bt-border, #ccc); border-radius: 9999px; }
::-webkit-scrollbar-thumb:hover { background: var(--bt-text-muted, #999); }
* { scrollbar-width: thin; scrollbar-color: var(--bt-border, #ccc) transparent; }

/* ButtonGroup */
.bt-button-group {
  display: inline-flex;
}
.bt-button-group > button:not(:first-child) {
  margin-left: -1px;
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
}
.bt-button-group > button:not(:last-child) {
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}

@keyframes bt-toast-in {
  from {
    transform: translateY(1rem);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

@keyframes bt-dropdown-in {
  from {
    transform: translateY(-0.25rem);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

@keyframes bt-dialog-in {
  from { transform: scale(0.96) translateY(-6px); opacity: 0; }
  to   { transform: scale(1) translateY(0); opacity: 1; }
}

@keyframes bt-fade-in {
  from { opacity: 0; transform: translateY(4px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes bt-progress-indeterminate {
  0%   { transform: translateX(-100%) scaleX(0.5); }
  50%  { transform: translateX(100%) scaleX(0.8); }
  100% { transform: translateX(300%) scaleX(0.5); }
}

/* Slider */
input[type="range"].bt-slider {
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  height: 6px;
  border-radius: 9999px;
  background: linear-gradient(
    to right,
    var(--bt-accent) 0%,
    var(--bt-accent) var(--bt-slider-value, 0%),
    var(--bt-bg-muted) var(--bt-slider-value, 0%),
    var(--bt-bg-muted) 100%
  );
  outline: none;
  cursor: pointer;
}
input[type="range"].bt-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--bt-accent);
  cursor: pointer;
  box-shadow: var(--bt-shadow-sm);
  border: 2px solid var(--bt-bg-elevated);
}
input[type="range"].bt-slider::-moz-range-thumb {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--bt-accent);
  cursor: pointer;
  box-shadow: var(--bt-shadow-sm);
  border: none;
}
input[type="range"].bt-slider:disabled {
  opacity: var(--bt-disabled-opacity);
  pointer-events: none;
}

@keyframes bt-shimmer {
  from { background-position: -200% 0; }
  to   { background-position:  200% 0; }
}
`;

// Sourced from: C:\Users\daria.THE_FLASH\OneDrive\Desktop\BakeThere\bakethere\src\components\bakethere\provider\BakeThereProvider.tsx
// BtTheme type (from ../types.ts) is INLINED here to make this file self-contained
const providerContent = `"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export type BtTheme = "dark" | "warm" | "plain";
// BtBaseProps is co-located here so component files can import it from BakeThereProvider
// rather than needing a separate types file in the user's project.
export type BtBaseProps = { theme?: BtTheme; className?: string; };

interface BakeThereContextValue {
  theme: BtTheme;
  setTheme: (theme: BtTheme) => void;
}

const BakeThereContext = createContext<BakeThereContextValue | null>(null);

interface BakeThereProviderProps {
  children: ReactNode;
  theme?: BtTheme;
  defaultTheme?: BtTheme;
}

export function BakeThereProvider({
  children,
  theme: controlledTheme,
  defaultTheme = "dark",
}: BakeThereProviderProps) {
  const [internalTheme, setInternalTheme] = useState<BtTheme>(defaultTheme);

  const activeTheme = controlledTheme ?? internalTheme;
  const setTheme = controlledTheme !== undefined ? () => {} : setInternalTheme;

  return (
    <BakeThereContext.Provider value={{ theme: activeTheme, setTheme }}>
      <div data-bt-theme={activeTheme}>
        {children}
      </div>
    </BakeThereContext.Provider>
  );
}

export function useBakeThereTheme(): BakeThereContextValue {
  const ctx = useContext(BakeThereContext);
  if (!ctx) {
    throw new Error("useBakeThereTheme must be used within a BakeThereProvider");
  }
  return ctx;
}

export function useThemeProps(): { "data-bt-theme": BtTheme } {
  const { theme } = useBakeThereTheme();
  return { "data-bt-theme": theme };
}
`;

// Sourced from: C:\Users\daria.THE_FLASH\OneDrive\Desktop\BakeThere\bakethere\src\lib\utils.ts
const utilsContent = `import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
`;

export const infra: Record<InfraDep, InfraFile> = {
  tokens: { name: "bakethere-tokens.css", content: tokensCssContent },
  globals: { name: "bakethere-globals.css", content: bakethereGlobalsContent },
  provider: { name: "BakeThereProvider.tsx", content: providerContent },
  utils: { name: "utils.ts", content: utilsContent },
};
