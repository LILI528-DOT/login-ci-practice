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

test("重新输入密码时清除旧错误提示", () => {
  const state = {
    username: "bob",
    password: "",
    error: "密码错误"
  };

  const next = onPasswordInput(state, "abc");

  assert.equal(next.password, "abc");
  assert.equal(next.error, "");
  assert.equal(state.error, "密码错误");
});
