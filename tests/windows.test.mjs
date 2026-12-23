import test from "node:test";
import assert from "node:assert/strict";
import { manage } from "../src/manager.ts";
test("focus, minimize, restore and close preserve other windows", () => {
  let state = [];
  const act = (app, type) => (state = manage(state, { app, type }));
  act("Welcome", "show");
  act("My Projects", "show");
  act("Welcome", "show");
  assert.deepEqual(
    state.map((w) => w.app),
    ["My Projects", "Welcome"],
  );
  act("Welcome", "minimize");
  assert.equal(state.at(-1).hidden, true);
  act("Welcome", "show");
  assert.equal(state.at(-1).hidden, false);
  act("Welcome", "close");
  assert.deepEqual(
    state.map((w) => w.app),
    ["My Projects"],
  );
});
