import { test } from "node:test";
import { render } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { deepEqual } from "rich-assert";
import { useHotkeys } from "./use-hotkeys.ts";

test("leave Enter to the button that has the keyboard focus", async () => {
  const log: string[] = [];

  function Page() {
    useHotkeys({ ["Enter"]: () => log.push("hotkey") });
    return (
      <>
        <button onClick={() => log.push("button")}>button</button>
        <input />
      </>
    );
  }

  const r = render(<Page />);

  await userEvent.keyboard("{Enter}");
  deepEqual(log, ["hotkey"]);

  await userEvent.tab();
  await userEvent.keyboard("{Enter}");
  deepEqual(log, ["hotkey", "button"]);

  await userEvent.tab();
  await userEvent.keyboard("{Enter}");
  deepEqual(log, ["hotkey", "button", "hotkey"]);

  r.unmount();
});
