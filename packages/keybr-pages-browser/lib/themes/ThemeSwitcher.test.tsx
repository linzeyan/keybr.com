import { test } from "node:test";
import { FakeIntlProvider } from "@keybr/intl";
import { staticTheme, ThemeContext, ThemePrefs } from "@keybr/themes";
import { PortalContainer } from "@keybr/widget";
import { render } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { deepEqual, equal, isNotNull, isNull } from "rich-assert";
import { ThemeSwitcher } from "./ThemeSwitcher.tsx";

test("choose a color theme with the keyboard", async () => {
  const { r, selected } = renderSwitcher();
  const button = r.getByTitle("Color theme");

  button.focus();
  await userEvent.keyboard("{Enter}");
  equal(document.activeElement, r.getByText("Dark"));

  await userEvent.keyboard("{ArrowDown}");
  equal(document.activeElement, r.getByText("Gray"));

  await userEvent.keyboard("{Enter}");
  deepEqual(selected, ["gray"]);
  isNull(r.queryByRole("menu"));
  equal(document.activeElement, button);

  r.unmount();
});

test("leave the menu without choosing", async () => {
  const { r, selected } = renderSwitcher();
  const button = r.getByTitle("Interface font");

  await userEvent.click(button);
  isNotNull(r.queryByRole("menu"));
  await userEvent.keyboard("{Escape}");
  isNull(r.queryByRole("menu"));
  equal(document.activeElement, button);

  await userEvent.click(button);
  isNotNull(r.queryByRole("menu"));
  await userEvent.click(r.getByText("elsewhere"));
  isNull(r.queryByRole("menu"));

  await userEvent.click(button);
  isNotNull(r.queryByRole("menu"));
  await userEvent.click(button);
  isNull(r.queryByRole("menu"));

  deepEqual(selected, []);

  r.unmount();
});

test("offer full screen only where the browser has it", () => {
  for (const fullscreenState of [null, false]) {
    const { r } = renderSwitcher(fullscreenState);
    equal(
      r.queryByTitle("Enter full-screen mode.") != null,
      fullscreenState != null,
    );
    r.unmount();
  }
});

function renderSwitcher(fullscreenState: boolean | null = false) {
  const selected: string[] = [];
  const r = render(
    <FakeIntlProvider>
      <ThemeContext.Provider
        value={{
          ...staticTheme(new ThemePrefs({ color: "dark", font: "open-sans" })),
          fullscreenState,
          switchColor: (id) => {
            selected.push(id);
          },
          switchFont: (id) => {
            selected.push(id);
          },
        }}
      >
        <ThemeSwitcher />
        <p>elsewhere</p>
        <PortalContainer />
      </ThemeContext.Provider>
    </FakeIntlProvider>,
  );
  return { r, selected };
}
