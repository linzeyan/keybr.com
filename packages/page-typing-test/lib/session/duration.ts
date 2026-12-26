import { computeSpeed, type Step } from "@keybr/textinput";
import { defineMessage, type MessageDescriptor } from "react-intl";
import { type Duration, DurationType, type Progress } from "./types.ts";

export function timeDuration(time: number): Duration {
  return { type: DurationType.Time, value: time };
}

export function lengthDuration(length: number): Duration {
  return { type: DurationType.Length, value: length };
}

export const duration_15_seconds = timeDuration(15_000);
export const duration_30_seconds = timeDuration(30_000);
export const duration_60_seconds = timeDuration(60_000);
export const duration_100_chars = lengthDuration(100);
export const duration_500_chars = lengthDuration(500);
export const duration_1000_chars = lengthDuration(1000);

export type NamedDuration = {
  readonly label: MessageDescriptor;
  readonly duration: Duration;
};

export const durations: readonly NamedDuration[] = [
  {
    label: defineMessage({
      id: "t_15_seconds",
      defaultMessage: "15 seconds",
    }),
    duration: duration_15_seconds,
  },
  {
    label: defineMessage({
      id: "t_30_seconds",
      defaultMessage: "30 seconds",
    }),
    duration: duration_30_seconds,
  },
  {
    label: defineMessage({
      id: "t_one_minute",
      defaultMessage: "one minute",
    }),
    duration: duration_60_seconds,
  },
  {
    label: defineMessage({
      id: "t_100_characters",
      defaultMessage: "100 characters",
    }),
    duration: duration_100_chars,
  },
  {
    label: defineMessage({
      id: "t_500_characters",
      defaultMessage: "500 characters",
    }),
    duration: duration_500_chars,
  },
  {
    label: defineMessage({
      id: "t_1000_characters",
      defaultMessage: "1000 characters",
    }),
    duration: duration_1000_chars,
  },
];

export function computeProgress(
  duration: Duration,
  steps: readonly Step[],
): { progress: Progress; completed: boolean } {
  const { length } = steps;
  let time = 0;
  let progress = 0;
  let speed = 0;
  let completed = false;
  if (length > 0) {
    const head = steps[0];
    const curr = steps[length - 1];
    time = curr.timeStamp - head.timeStamp;
    speed = computeSpeed(length, time);
    switch (duration.type) {
      case DurationType.Time: {
        progress = time / duration.value;
        completed = time >= duration.value;
        break;
      }
      case DurationType.Length: {
        progress = length / duration.value;
        completed = length >= duration.value;
        break;
      }
    }
  }
  return {
    progress: {
      time,
      length,
      progress,
      speed,
    },
    completed,
  };
}
