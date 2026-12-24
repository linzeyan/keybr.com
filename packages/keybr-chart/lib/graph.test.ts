import { test } from "node:test";
import { Range, Vector } from "@keybr/math";
import { Graphics, type Rect } from "@keybr/widget";
import { deepEqual, equal } from "rich-assert";
import { paintScatterPlot, projection } from "./graph.ts";

test("paint every point of a long history with few fills", () => {
  // Filling twenty thousand circles one by one freezes Safari for a third of
  // a second on every step of the smoothness slider.
  const painted: number[] = [];
  let fills = 0;
  const context = {
    save() {},
    restore() {},
    beginPath() {},
    moveTo() {},
    arc(x: number) {
      painted.push(x);
    },
    fill() {
      fills += 1;
    },
  };

  const count = 1050;
  const vx = new Vector();
  const vy = new Vector();
  for (let i = 0; i < count; i++) {
    vx.add(i);
    vy.add(i);
  }
  const box = { x: 0, y: 0, width: count - 1, height: 100 } as Rect;
  const proj = projection(box, Range.from(vx), Range.from(vy));

  new Graphics(context as unknown as CanvasRenderingContext2D).paint(
    paintScatterPlot(proj, vx, vy, { style: {} }),
  );

  deepEqual(
    painted.map((x) => Math.round(x)),
    Array.from({ length: count }, (_, i) => i),
  );
  equal(fills, 11);
});
