const test = require("node:test");
const assert = require("node:assert/strict");
const { onPasswordInput } = require("../src/login.js");

test("输入密码时返回新状态，原表单保持不变", () => {
  const state = { username: "bob", password: "", error: "" };
  const next = onPasswordInput(state, "abc");

  assert.notStrictEqual(next, state);
  assert.equal(next.password, "abc");
  assert.equal(state.password, "");
});
