import { defineMessage, type MessageDescriptor } from "react-intl";

export type Theme = {
  readonly id: string;
  readonly name: string | MessageDescriptor;
};

export class ThemeList implements Iterable<Theme> {
  readonly #themes: readonly Theme[];

  constructor(themes: readonly Theme[]) {
    this.#themes = [...themes];
  }

  [Symbol.iterator](): IterableIterator<Theme> {
    return this.#themes[Symbol.iterator]();
  }

  get default(): Theme {
    return this.#themes[0];
  }

  find(id: string): Theme {
    return this.#themes.find((item) => item.id === id) ?? this.#themes[0];
  }
}

export const COLORS = new ThemeList([
  {
    id: "system",
    name: defineMessage({
      id: "t_color_System",
      defaultMessage: "System",
    }),
  },
  {
    id: "light",
    name: defineMessage({
      id: "t_color_Light",
      defaultMessage: "Light",
    }),
  },
  {
    id: "dark",
    name: defineMessage({
      id: "t_color_Dark",
      defaultMessage: "Dark",
    }),
  },
  {
    id: "gray",
    name: defineMessage({
      id: "t_color_Gray",
      defaultMessage: "Gray",
    }),
  },
  {
    id: "yellow",
    name: defineMessage({
      id: "t_color_Yellow",
      defaultMessage: "Yellow",
    }),
  },
  {
    id: "garden",
    name: defineMessage({
      id: "t_color_Garden",
      defaultMessage: "Garden",
    }),
  },
  {
    id: "coffee",
    name: defineMessage({
      id: "t_color_Coffee",
      defaultMessage: "Coffee",
    }),
  },
  {
    id: "chocolate",
    name: defineMessage({
      id: "t_color_Chocolate",
      defaultMessage: "Chocolate",
    }),
  },
  {
    id: "honey",
    name: defineMessage({
      id: "t_color_Honey",
      defaultMessage: "Honey",
    }),
  },
  {
    id: "custom",
    name: defineMessage({
      id: "t_color_Custom_",
      defaultMessage: "Custom...",
    }),
  },
]);

export const FONTS = new ThemeList([
  {
    id: "open-sans",
    name: "Open Sans",
  },
  {
    id: "roboto",
    name: "Roboto",
  },
  {
    id: "rubik",
    name: "Rubik",
  },
  {
    id: "shantell-sans",
    name: "Shantell Sans",
  },
  {
    id: "spectral",
    name: "Spectral",
  },
  {
    id: "nunito",
    name: "Nunito",
  },
  {
    id: "ubuntu",
    name: "Ubuntu",
  },
  {
    id: "cormorant",
    name: "Cormorant",
  },
  {
    id: "sans-serif",
    name: "sans-serif",
  },
  {
    id: "serif",
    name: "serif",
  },
  {
    id: "monospace",
    name: "monospace",
  },
  {
    id: "cursive",
    name: "cursive",
  },
]);
