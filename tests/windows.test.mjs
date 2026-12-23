import test from "node:test";
import assert from "node:assert/strict";
import { manage } from "../src/manager.ts";
test("focus, minimize, restore and close preserve other windows", () => {
  let state = [];
  const act = (app, type) => (state = manage(state, { app, type }));
  act("My Profile", "show");
  act("Paint", "show");
  act("My Profile", "show");
  assert.deepEqual(
    state.map((w) => w.app),
    ["Paint", "My Profile"],
  );
  act("My Profile", "minimize");
  assert.equal(state.at(-1).hidden, true);
  act("My Profile", "show");
  assert.equal(state.at(-1).hidden, false);
  act("My Profile", "close");
  assert.deepEqual(
    state.map((w) => w.app),
    ["Paint"],
  );
});

test("moving a window preserves its position after restore", () => {
  const app = "My Profile";
  let stack = manage([], { type: "show", app });
  stack = manage(stack, { type: "move", app, x: 84, y: -20 });
  stack = manage(stack, { type: "minimize", app });
  assert.deepEqual(manage(stack, { type: "show", app }), [
    { app, x: 84, y: -20, hidden: false },
  ]);
});
