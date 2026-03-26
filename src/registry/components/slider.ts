import type { RegistryComponent } from "../../types";

export const slider: RegistryComponent = {
  name: "slider",
  category: "primitives",
  description: "Range slider with themed track and thumb",
  infraDeps: ["tokens", "globals", "provider", "utils"],
  componentDeps: [],
  npmDeps: [],
  htmlVariants: [
    {
      name: "default (25%)",
      html: `<div class="w-full">
  <input
    type="range"
    min="0"
    max="100"
    step="1"
    value="25"
    style="--bt-slider-value: 25%"
    class="bt-slider"
  />
</div>`,
    },
    {
      name: "default (75%)",
      html: `<div class="w-full">
  <input
    type="range"
    min="0"
    max="100"
    step="1"
    value="75"
    style="--bt-slider-value: 75%"
    class="bt-slider"
  />
</div>`,
    },
  ],
  files: [
    {
      name: "Slider.tsx",
      content: `"use client";

import { useState, useCallback } from "react";
import { cn } from "@/lib/utils";
import { useBakeThereTheme } from "../../provider";
import type { SliderProps } from "./slider.types";

export function Slider({
  value: controlledValue,
  defaultValue = 50,
  min = 0,
  max = 100,
  step = 1,
  disabled = false,
  onChange,
  theme,
  className,
}: SliderProps) {
  const { theme: contextTheme } = useBakeThereTheme();
  const activeTheme = theme ?? contextTheme;

  const [internalValue, setInternalValue] = useState(defaultValue);
  const value = controlledValue ?? internalValue;

  const range = max - min;
  const percentage = range === 0 ? 0 : ((value - min) / range) * 100;

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const next = Number(e.target.value);
      if (controlledValue === undefined) setInternalValue(next);
      onChange?.(next);
    },
    [controlledValue, onChange]
  );

  return (
    <div data-bt-theme={activeTheme} className={cn("w-full", className)}>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={handleChange}
        style={
          { "--bt-slider-value": \`\${percentage}%\` } as React.CSSProperties
        }
        className="bt-slider"
      />
    </div>
  );
}
`,
    },
    {
      name: "slider.types.ts",
      content: `import type { BtTheme } from "../../types";

export interface SliderProps {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  onChange?: (value: number) => void;
  theme?: BtTheme;
  className?: string;
}
`,
    },
  ],
};
