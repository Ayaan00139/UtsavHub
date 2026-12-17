const test = require("node:test");
const assert = require("node:assert/strict");
const { doSignup } = require("./ControllerUser");

function mockRes() {
  return {
    body: null,
    json(payload) {
      this.body = payload;
      return this;
    },
  };
}

test("doSignup rejects missing emailid", async () => {
  const req = { body: { password: "secret" } };
  const res = mockRes();

  await doSignup(req, res);

  assert.equal(res.body.status, false);
  assert.equal(res.body.msg, "Email ID is required.");
});

test("doSignup rejects missing password", async () => {
  const req = { body: { emailid: "test@example.com" } };
  const res = mockRes();

  await doSignup(req, res);

  assert.equal(res.body.status, false);
  assert.match(res.body.msg, /password/i);
});
