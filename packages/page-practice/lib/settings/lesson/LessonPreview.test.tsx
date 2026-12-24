import { test } from "node:test";
import { FakeIntlProvider } from "@keybr/intl";
import { keyboardProps, Language, Layout, loadKeyboard } from "@keybr/keyboard";
import {
  GuidedLesson,
  type Lesson,
  lessonProps,
  NumbersLesson,
} from "@keybr/lesson";
import { FakePhoneticModel } from "@keybr/phonetic-model";
import { FakeResultContext, ResultFaker } from "@keybr/result";
import { FakeSettingsContext, Settings } from "@keybr/settings";
import { render } from "@testing-library/react";
import { equal, notEqual } from "rich-assert";
import { LessonPreview } from "./LessonPreview.tsx";

const keyboard = loadKeyboard(Layout.EN_US);
const results = new ResultFaker().nextResultList(100);

const settings = new Settings()
  .set(keyboardProps.language, Language.EN)
  .set(keyboardProps.layout, Layout.EN_US);

const guided = (settings: Settings) =>
  new GuidedLesson(settings, keyboard, new FakePhoneticModel(), []);

const numbers = (settings: Settings) =>
  new NumbersLesson(settings, keyboard, new FakePhoneticModel());

function countScans<T extends Lesson>(lesson: T) {
  let scans = 0;
  const filter = lesson.filter.bind(lesson);
  lesson.filter = (results) => {
    scans += 1;
    return filter(results);
  };
  return { lesson, scans: () => scans };
}

const page = (lesson: Lesson) => (
  <FakeIntlProvider>
    <FakeSettingsContext initialSettings={lesson.settings}>
      <FakeResultContext initialResults={results}>
        <LessonPreview lesson={lesson} />
      </FakeResultContext>
    </FakeSettingsContext>
  </FakeIntlProvider>
);

test("do not scan the history again when only the target speed changes", () => {
  // Dragging the slider makes a new lesson on every step, and scanning
  // a history of twenty thousand results freezes the page every time.
  const slow = countScans(guided(settings.set(lessonProps.targetSpeed, 100)));
  const fast = countScans(guided(settings.set(lessonProps.targetSpeed, 700)));

  const r = render(page(slow.lesson));
  equal(slow.scans(), 1);
  const before = r.container.innerHTML;

  r.rerender(page(fast.lesson));
  equal(fast.scans(), 0);

  const fresh = render(page(guided(fast.lesson.settings)));
  equal(r.container.innerHTML, fresh.container.innerHTML);
  notEqual(r.container.innerHTML, before);

  fresh.unmount();
  r.unmount();
});

test("scan the history again when the letters change", () => {
  const letters = countScans(guided(settings));
  const digits = countScans(numbers(settings));

  const r = render(page(letters.lesson));
  r.rerender(page(digits.lesson));
  equal(digits.scans(), 1);

  const fresh = render(page(numbers(settings)));
  equal(r.container.innerHTML, fresh.container.innerHTML);

  fresh.unmount();
  r.unmount();
});
