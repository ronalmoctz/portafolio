// Run with: node --test src/scripts/orbit-math.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { EARTH_MASK, EARTH_MASK_HEIGHT, EARTH_MASK_WIDTH } from "../data/earth-mask.ts";
import { decodeMask, isOccluded, orbitPosition, rubberband, toLonLat, viewToWorld, worldToView } from "./orbit-math.ts";

const deg = (d: number) => (d * Math.PI) / 180;
const close = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-9, `${a} ≈ ${b}`);

test("land mask matches known land and ocean points", () => {
  const isLand = decodeMask(EARTH_MASK, EARTH_MASK_WIDTH, EARTH_MASK_HEIGHT);
  assert.equal(isLand(deg(-100), deg(40)), true); // United States
  assert.equal(isLand(deg(20), deg(10)), true); // Sahara
  assert.equal(isLand(deg(-150), deg(0)), false); // Pacific
  assert.equal(isLand(deg(-30), deg(30)), false); // Atlantic
});

test("viewToWorld inverts worldToView", () => {
  const p = { x: 0.3, y: -0.5, z: 0.81 };
  const back = viewToWorld(worldToView(p, 1.2, -0.4), 1.2, -0.4);
  close(back.x, p.x); close(back.y, p.y); close(back.z, p.z);
});

test("the point facing the viewer is longitude 0, latitude 0 at rest", () => {
  const { lon, lat } = toLonLat(viewToWorld({ x: 0, y: 0, z: 1 }, 0, 0));
  close(lon, 0); close(lat, 0);
});

test("orbits keep their radius and occlusion only hides bodies behind the disc", () => {
  const o = { radius: 1.6, inclination: 0.4, node: 1, phase: 0.3, speed: 0.2 };
  const p = orbitPosition(o, 12);
  close(Math.hypot(p.x, p.y, p.z), 1.6);
  assert.equal(isOccluded({ x: 0.2, y: 0.1, z: -1 }), true);
  assert.equal(isOccluded({ x: 0.2, y: 0.1, z: 1 }), false);
  assert.equal(isOccluded({ x: 1.4, y: 0, z: -1 }), false);
});

test("rubberband passes values inside the range and resists past it", () => {
  assert.equal(rubberband(0.2, -1, 1), 0.2);
  const past = rubberband(2, -1, 1);
  assert.ok(past > 1 && past < 2);
});
