exports.onPasswordInput = function onPasswordInput(state, password) {
  return { ...state, password, error: "" };
};