import { test } from "node:test";
import { FakeIntlProvider } from "@keybr/intl";
import { keyboardProps, Language } from "@keybr/keyboard";
import { lessonProps, LessonType } from "@keybr/lesson";
import { FakePhoneticModel } from "@keybr/phonetic-model";
import { PhoneticModelLoader } from "@keybr/phonetic-model-loader";
import { FakeResultContext, ResultFaker } from "@keybr/result";
import { FakeSettingsContext, Settings } from "@keybr/settings";
import { PortalContainer } from "@keybr/widget";
import { render } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { includes, isNotNull, isNull } from "rich-assert";
import { PracticeScreen } from "./PracticeScreen.tsx";

const faker = new ResultFaker();

test("render", async () => {
  PhoneticModelLoader.loader = FakePhoneticModel.loader;

  const r = render(
    <FakeIntlProvider>
      {/* The fake phonetic model knows only English letters. */}
      <FakeSettingsContext
        initialSettings={new Settings()
          .set(keyboardProps.language, Language.EN)
          .set(lessonProps.type, LessonType.CUSTOM)
          .set(lessonProps.customText.content, "abcdefghij")}
      >
        <FakeResultContext initialResults={faker.nextResultList(100)}>
          <PracticeScreen />
        </FakeResultContext>
      </FakeSettingsContext>
    </FakeIntlProvider>,
  );

  isNotNull(await r.findByTitle("Change lesson settings", { exact: false }));
  includes(r.container.textContent!, "abcdefghij");

  r.unmount();
});

test("show the tour to a new visitor once", async () => {
  PhoneticModelLoader.loader = FakePhoneticModel.loader;

  const json = new Settings()
    .set(keyboardProps.language, Language.EN)
    .set(lessonProps.type, LessonType.CUSTOM)
    .set(lessonProps.customText.content, "abcdefghij")
    .toJSON();

  // Practicing does not save the settings, so they are new on every visit.
  const visit = () =>
    render(
      <FakeIntlProvider>
        <FakeSettingsContext initialSettings={new Settings(json, true)}>
          <FakeResultContext initialResults={faker.nextResultList(100)}>
            <PracticeScreen />
          </FakeResultContext>
        </FakeSettingsContext>
        <PortalContainer />
      </FakeIntlProvider>,
    );

  const r1 = visit();
  await userEvent.click(await r1.findByTitle("Close"));
  isNull(r1.queryByText("Next"));
  r1.unmount();

  const r2 = visit();
  const help = await r2.findByTitle("tour", { exact: false });
  isNull(r2.queryByText("Next"));
  await userEvent.click(help);
  isNotNull(r2.queryByText("Next"));
  r2.unmount();
});
