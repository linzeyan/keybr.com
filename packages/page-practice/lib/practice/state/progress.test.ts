import { test } from "node:test";
import { Layout, loadKeyboard } from "@keybr/keyboard";
import { schedule } from "@keybr/lang";
import { GuidedLesson } from "@keybr/lesson";
import { FakePhoneticModel } from "@keybr/phonetic-model";
import { ResultFaker } from "@keybr/result";
import { Settings } from "@keybr/settings";
import { deepEqual, equal } from "rich-assert";
import { Progress } from "./progress.ts";

const settings = new Settings();
const lesson = new GuidedLesson(
  settings,
  loadKeyboard(Layout.EN_US),
  new FakePhoneticModel(["uno", "due", "tre"]),
  [],
);
const results = new ResultFaker().nextResultList(1050);

const countChunks = async (work: AsyncIterable<unknown>) => {
  let count = 0;
  for await (const _ of work) {
    count += 1;
  }
  return count;
};

test("seed all results in order", async () => {
  const seeded = new Progress(settings, lesson);
  seeded.seed(results);

  const progress = new Progress(settings, lesson);
  await schedule(progress.seedAsync(results));

  deepEqual(progress.keyStatsMap.results, results);
  deepEqual([...progress.keyStatsMap.copy()], [...seeded.keyStatsMap.copy()]);
});

test("fill a slice of time before yielding to the browser", async (ctx) => {
  // Every yield costs a timer delay and a render of the progress bar, so a fast
  // computer must not wait two hundred times to load a long history.
  ctx.mock.method(performance, "now", () => 0);
  equal(
    await countChunks(new Progress(settings, lesson).seedAsync(results)),
    1,
  );
});

test("yield to the browser when results are slow to append", async (ctx) => {
  // The loading screen must stay responsive on a slow computer.
  let now = 0;
  ctx.mock.method(performance, "now", () => (now += 1000));
  equal(
    await countChunks(new Progress(settings, lesson).seedAsync(results)),
    11,
  );
});

test("continue an interrupted seeding", async (ctx) => {
  let now = 0;
  ctx.mock.method(performance, "now", () => (now += 1000));
  const progress = new Progress(settings, lesson);

  await progress.seedAsync(results).next();
  equal(progress.keyStatsMap.results.length, 100);

  await countChunks(progress.seedAsync(results));
  deepEqual(progress.keyStatsMap.results, results);
});
