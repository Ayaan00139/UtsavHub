const test = require("node:test");
const assert = require("node:assert/strict");
const jwt = require("jsonwebtoken");
const tokenValidate = require("./tokenValidate");

process.env.ACCESS_KEY = "test-secret-key";

// Helper to create fake Express req/res/next objects
function mockExpress(authHeader) {
    const req = {
        method: "GET",
        originalUrl: "/test",
        headers: authHeader ? { authorization: authHeader } : {},
    };
    const res = {
        statusCode: null,
        sendStatus(code) {
            this.statusCode = code;
            return this;
        },
    };
    let nextCalled = false;
    const next = () => {
        nextCalled = true;
    };
    return { req, res, next, wasNextCalled: () => nextCalled };
}

test("returns 401 when Authorization header is missing", () => {
    const { req, res, next, wasNextCalled } = mockExpress(null);

    tokenValidate(req, res, next);

    assert.equal(res.statusCode, 401);
    assert.equal(wasNextCalled(), false);
});

test("returns 401 when token is invalid", () => {
    const { req, res, next, wasNextCalled } = mockExpress("Bearer fake.invalid.token");

    tokenValidate(req, res, next);

    assert.equal(res.statusCode, 401);
    assert.equal(wasNextCalled(), false);
});

test("sets req.user and calls next() when token is valid", () => {
    const validToken = jwt.sign({ email: "ayaan@test.com" }, process.env.ACCESS_KEY);
    const { req, res, next, wasNextCalled } = mockExpress(`Bearer ${validToken}`);

    tokenValidate(req, res, next);

    assert.equal(wasNextCalled(), true);
    assert.equal(req.user.email, "ayaan@test.com");
    assert.equal(res.statusCode, null);
});
