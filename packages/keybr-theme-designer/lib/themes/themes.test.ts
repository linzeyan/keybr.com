import { test } from "node:test";
import { type Color } from "@keybr/color";
import { type CustomTheme } from "@keybr/themes";
import { isTrue } from "rich-assert";
import * as themes from "./themes.ts";

// The text sizes of the interface need 4.5:1 to be readable, WCAG 2.2 AA.
const minContrast = 4.5;

const textProps = [
  "--text-color",
  "--Name-color",
  "--Value-color",
  "--Value--more__color",
  "--Value--less__color",
] as const;

for (const [name, theme] of Object.entries(themes)) {
  test(`${name} has readable text`, () => {
    const background = getColor(theme, "--primary");
    for (const prop of textProps) {
      const color = getColor(
        theme,
        prop === "--text-color" ? "--secondary" : prop,
      );
      const value = contrast(color, background);
      isTrue(value >= minContrast, `${prop} is ${value.toFixed(2)}:1`);
    }
  });
}

function getColor(theme: CustomTheme, prop: string): Color {
  return theme.getColor(prop as any)!;
}

function contrast(a: Color, b: Color): number {
  const [x, y] = [luminance(a), luminance(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

function luminance(color: Color): number {
  const { r, g, b } = color.toRgb();
  const [lr, lg, lb] = [r, g, b].map((v) =>
    v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4,
  );
  return 0.2126 * lr + 0.7152 * lg + 0.0722 * lb;
}
