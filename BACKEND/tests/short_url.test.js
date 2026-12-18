import test, { after, beforeEach } from "node:test";
import assert from "node:assert/strict";

process.env.NODE_ENV = "test";
process.env.APP_URL = "http://localhost:5000/";

import { redis } from "../src/config/redis.config.js";
import urlSchema from "../src/models/short_url.model.js";
import {
  deleteCachedUrl,
  getCachedUrl,
  getUrlClicks,
  incrClicks,
  setCacheUrl,
} from "../src/services/cached.services.js";
import {
  createShortUrl,
  deleteUserUrl,
  redirectFromShortUrl,
  updateUserUrl,
} from "../src/controller/short_url.controller.js";

const createMockRes = () => {
  const res = {
    statusCode: 200,
    body: null,
    redirectTarget: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      return this;
    },
    send(payload) {
      this.body = payload;
      return this;
    },
    redirect(target) {
      this.redirectTarget = target;
      return this;
    },
  };
  return res;
};

after(() => {
  redis.disconnect();
});

beforeEach(() => {
  Object.defineProperty(redis, "status", {
    value: "end",
    configurable: true,
    writable: true,
  });
});

test("cached.services falls back safely when Redis is not ready", async () => {
  assert.equal(await getCachedUrl("url:abc"), null);
  assert.equal(await setCacheUrl("url:abc", "https://example.com"), false);
  assert.equal(await deleteCachedUrl("abc"), false);
  assert.equal(await incrClicks("abc"), null);
  assert.equal(await getUrlClicks("abc"), null);
});

test("cached.services returns parsed click count when Redis is ready", async (t) => {
  Object.defineProperty(redis, "status", {
    value: "ready",
    configurable: true,
    writable: true,
  });

  t.mock.method(redis, "get", async () => "42");
  t.mock.method(redis, "incr", async () => 43);

  assert.equal(await getUrlClicks("abc1234"), 42);
  assert.equal(await incrClicks("abc1234"), 43);
});

test("createShortUrl rejects invalid or unsafe URLs", async () => {
  const req1 = { body: { url: "javascript:alert(1)" }, user: { _id: "u1" } };
  const res1 = createMockRes();
  await createShortUrl(req1, res1);
  assert.equal(res1.statusCode, 400);

  const req2 = { body: {}, user: { _id: "u1" } };
  const res2 = createMockRes();
  await createShortUrl(req2, res2);
  assert.equal(res2.statusCode, 400);
});

test("createShortUrl saves URL and returns normalized short link", async (t) => {
  t.mock.method(urlSchema.prototype, "save", async function () {
    return this;
  });

  const req = {
    body: { url: "  https://example.com/docs  " },
    user: { _id: "user1" },
    protocol: "http",
    get: () => "localhost:5000",
  };
  const res = createMockRes();

  await createShortUrl(req, res);

  assert.equal(res.statusCode, 201);
  assert.match(res.body, /^http:\/\/localhost:5000\/[A-Za-z0-9_-]{7}$/);
});

test("redirectFromShortUrl returns 404 when short URL does not exist", async (t) => {
  t.mock.method(urlSchema, "findOne", async () => null);

  const req = { params: { id: "missing1" } };
  const res = createMockRes();

  await redirectFromShortUrl(req, res);

  assert.equal(res.statusCode, 404);
  assert.equal(res.body, "Short URL not found");
});

test("redirectFromShortUrl increments clicks and redirects", async (t) => {
  t.mock.method(urlSchema, "findOne", async () => ({
    full_url: "https://example.com/target",
    short_url: "abc1234",
  }));
  const updateOneMock = t.mock.method(urlSchema, "updateOne", async () => ({
    modifiedCount: 1,
  }));

  const req = { params: { id: "abc1234" } };
  const res = createMockRes();

  await redirectFromShortUrl(req, res);

  assert.equal(res.redirectTarget, "https://example.com/target");
  assert.equal(updateOneMock.mock.callCount(), 1);
  assert.deepEqual(updateOneMock.mock.calls[0].arguments, [
    { short_url: "abc1234" },
    { $inc: { clicks: 1 } },
  ]);
});

test("updateUserUrl validates URL and returns 404 when unowned or missing", async (t) => {
  const badReq = {
    params: { id: "id1" },
    body: { url: "ftp://example.com" },
    user: { _id: "u1" },
  };
  const badRes = createMockRes();
  await updateUserUrl(badReq, badRes);
  assert.equal(badRes.statusCode, 400);

  t.mock.method(urlSchema, "findOneAndUpdate", async () => null);
  const notFoundReq = {
    params: { id: "id1" },
    body: { url: "https://example.com/new" },
    user: { _id: "u1" },
  };
  const notFoundRes = createMockRes();
  await updateUserUrl(notFoundReq, notFoundRes);
  assert.equal(notFoundRes.statusCode, 404);
});

test("deleteUserUrl deletes owned URL and returns 404 if not found", async (t) => {
  t.mock.method(urlSchema, "findOneAndDelete", async ({ _id }) =>
    _id === "exists" ? { _id: "exists", short_url: "abc1234" } : null,
  );

  const missingRes = createMockRes();
  await deleteUserUrl(
    { params: { id: "missing" }, user: { _id: "u1" } },
    missingRes,
  );
  assert.equal(missingRes.statusCode, 404);

  const okRes = createMockRes();
  await deleteUserUrl(
    { params: { id: "exists" }, user: { _id: "u1" } },
    okRes,
  );
  assert.equal(okRes.statusCode, 200);
  assert.equal(okRes.body.id, "exists");
});
