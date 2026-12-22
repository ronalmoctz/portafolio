// Run with: node --test src/data/ai-flow.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { CANVAS, CARD, MAX_LINE, chapters, connector, steps } from "./ai-flow.ts";

const inside = (x: number, y: number, box: { x: number; y: number }) =>
  x > box.x && x < box.x + CARD.width && y > box.y && y < box.y + CARD.height;

test("every card and marker fits the diagram, and no card hides its own marker", () => {
  for (const s of steps) {
    assert.ok(s.card.x >= 0 && s.card.x + CARD.width <= CANVAS.width, `${s.id} card x`);
    assert.ok(s.card.y >= 0 && s.card.y + CARD.height <= CANVAS.height, `${s.id} card y`);
    assert.ok(s.marker.x > 0 && s.marker.x < CANVAS.width && s.marker.y > 0 && s.marker.y < CANVAS.height, `${s.id} marker`);
    assert.equal(inside(s.marker.x, s.marker.y, s.card), false, `${s.id} card covers its marker`);
  }
});

test("connectors start on the card border and end on the marker", () => {
  for (const s of steps) {
    const c = connector(s);
    const onX = c.x1 === s.card.x || c.x1 === s.card.x + CARD.width;
    const onY = c.y1 === s.card.y || c.y1 === s.card.y + CARD.height;
    assert.ok(onX || onY, `${s.id} starts on the border`);
    assert.deepEqual([c.x2, c.y2], [s.marker.x, s.marker.y]);
  }
});

test("copy is bilingual, three lines each, and short enough for one card line", () => {
  for (const s of steps) {
    assert.equal(s.lines.es.length, 3, s.id);
    assert.equal(s.lines.en.length, 3, s.id);
    for (const line of [...s.lines.es, ...s.lines.en]) assert.ok(line.length <= MAX_LINE, `${s.id}: "${line}"`);
    assert.ok(s.title.es && s.title.en, s.id);
  }
});

test("steps walk the chapters in order and every chapter has a step", () => {
  const order = steps.map((s) => s.chapter);
  assert.deepEqual(order, [...order].sort((a, b) => a - b));
  chapters.forEach((_, i) => assert.ok(order.includes(i), `chapter ${i}`));
  assert.equal(new Set(steps.map((s) => s.id)).size, steps.length);
});
