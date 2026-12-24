import { KeyboardOptions } from "@keybr/keyboard";
import { type Lesson } from "@keybr/lesson";
import { CurrentKeyRow, KeySetRow } from "@keybr/lesson-ui";
import { LCG } from "@keybr/rand";
import {
  type KeyStatsMap,
  makeKeyStatsMap,
  type Result,
  useResults,
} from "@keybr/result";
import { useSettings } from "@keybr/settings";
import {
  TextInput,
  toTextDisplaySettings,
  toTextInputSettings,
} from "@keybr/textinput";
import { StaticText } from "@keybr/textinput-ui";
import { FieldSet } from "@keybr/widget";
import { type ReactNode, useMemo, useRef } from "react";
import { useIntl } from "react-intl";
import * as styles from "./LessonPreview.module.less";

export function LessonPreview({
  lesson,
}: {
  readonly lesson: Lesson;
}): ReactNode {
  const { formatMessage } = useIntl();
  const { settings } = useSettings();
  const keyStatsMap = useKeyStatsMap(lesson);
  const { lessonKeys, textInput } = useMemo(() => {
    const lessonKeys = lesson.update(keyStatsMap);
    const textInput = new TextInput(
      lesson.generate(lessonKeys, LCG(123)),
      toTextInputSettings(settings),
    );
    return { lessonKeys, textInput };
  }, [settings, lesson, keyStatsMap]);
  return (
    <FieldSet
      legend={formatMessage({
        id: "t_Lesson_preview:",
        defaultMessage: "Lesson preview",
      })}
    >
      <div className={styles.root}>
        <KeySetRow lessonKeys={lessonKeys} />
        <CurrentKeyRow lessonKeys={lessonKeys} />
        <div className={styles.text}>
          <StaticText
            settings={toTextDisplaySettings(settings)}
            lines={textInput.lines}
          />
        </div>
      </div>
    </FieldSet>
  );
}

function useKeyStatsMap(lesson: Lesson): KeyStatsMap {
  const { results } = useResults();
  const { family } = KeyboardOptions.from(lesson.settings).layout;
  const last = useRef<{
    readonly results: readonly Result[];
    readonly family: string;
    readonly keyStatsMap: KeyStatsMap;
  } | null>(null);
  if (
    last.current == null ||
    last.current.results !== results ||
    last.current.family !== family ||
    !sameItems(last.current.keyStatsMap.letters, lesson.letters)
  ) {
    last.current = {
      results,
      family,
      keyStatsMap: makeKeyStatsMap(lesson.letters, lesson.filter(results)),
    };
  }
  return last.current.keyStatsMap;
}

function sameItems<T>(a: readonly T[], b: readonly T[]): boolean {
  return a.length === b.length && a.every((item, index) => item === b[index]);
}
