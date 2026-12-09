'use strict';

const test = require('node:test');
const assert = require('node:assert');
const http = require('node:http');
const lib = require('../src/index.cjs');

function serve(handler) {
	return new Promise(function (resolve) {
		const seen = [];
		const server = http.createServer(function (req, res) {
			let body = "";
			req.on("data", function (c) { body += c; });
			req.on("end", function () { seen.push({ method: req.method, url: req.url, auth: req.headers.authorization, body: body ? JSON.parse(body) : null }); handler(req, res, seen.length); });
		});
		server.listen(0, "127.0.0.1", function () { resolve({ server: server, seen: seen, base: "http://127.0.0.1:" + server.address().port }); });
	});
}
function ok(res) { res.setHeader("content-type", "application/json"); res.end(JSON.stringify({ data: { success: 1 }, api: { success: true, cost: 1 } })); }

test("requestPensionCertBundle 은(는) 인증 헤더와 경로로 호출한다", async function () {
	const s = await serve(function (req, res) { ok(res); });
	try {
		const result = await lib.requestPensionCertBundle({"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider"}, { apiKey: "KEY", baseUrl: s.base });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen[0].method, "POST");
		assert.strictEqual(s.seen[0].url, "/rest/req_nps_cert_bundle");
		assert.strictEqual(s.seen[0].auth, "Bearer KEY");
		assert.deepStrictEqual(s.seen[0].body, {"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider"});
	} finally { s.server.close(); }
});

test("getPensionCertBundle 은(는) 인증 헤더와 경로로 호출한다", async function () {
	const s = await serve(function (req, res) { ok(res); });
	try {
		const result = await lib.getPensionCertBundle({"transactionId":"sample-transactionId"}, { apiKey: "KEY", baseUrl: s.base });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen[0].method, "POST");
		assert.strictEqual(s.seen[0].url, "/rest/get_nps_cert_bundle");
		assert.strictEqual(s.seen[0].auth, "Bearer KEY");
		assert.deepStrictEqual(s.seen[0].body, {"transactionId":"sample-transactionId"});
	} finally { s.server.close(); }
});

test("requestPensionInsolvencyBundle 은(는) 인증 헤더와 경로로 호출한다", async function () {
	const s = await serve(function (req, res) { ok(res); });
	try {
		const result = await lib.requestPensionInsolvencyBundle({"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider"}, { apiKey: "KEY", baseUrl: s.base });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen[0].method, "POST");
		assert.strictEqual(s.seen[0].url, "/rest/req_nps_insolvency_bundle");
		assert.strictEqual(s.seen[0].auth, "Bearer KEY");
		assert.deepStrictEqual(s.seen[0].body, {"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider"});
	} finally { s.server.close(); }
});

test("getPensionInsolvencyBundle 은(는) 인증 헤더와 경로로 호출한다", async function () {
	const s = await serve(function (req, res) { ok(res); });
	try {
		const result = await lib.getPensionInsolvencyBundle({"transactionId":"sample-transactionId"}, { apiKey: "KEY", baseUrl: s.base });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen[0].method, "POST");
		assert.strictEqual(s.seen[0].url, "/rest/get_nps_insolvency_bundle");
		assert.strictEqual(s.seen[0].auth, "Bearer KEY");
		assert.deepStrictEqual(s.seen[0].body, {"transactionId":"sample-transactionId"});
	} finally { s.server.close(); }
});

test("requestPensionCreditCert 은(는) 인증 헤더와 경로로 호출한다", async function () {
	const s = await serve(function (req, res) { ok(res); });
	try {
		const result = await lib.requestPensionCreditCert({"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","year":"sample-year","use_purpose":"sample-use_purpose","submit_to":"sample-submit_to","delivery":"sample-delivery"}, { apiKey: "KEY", baseUrl: s.base });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen[0].method, "POST");
		assert.strictEqual(s.seen[0].url, "/rest/req_pension_credit_cert");
		assert.strictEqual(s.seen[0].auth, "Bearer KEY");
		assert.deepStrictEqual(s.seen[0].body, {"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","year":"sample-year","use_purpose":"sample-use_purpose","submit_to":"sample-submit_to","delivery":"sample-delivery"});
	} finally { s.server.close(); }
});

test("getPensionCreditCert 은(는) 인증 헤더와 경로로 호출한다", async function () {
	const s = await serve(function (req, res) { ok(res); });
	try {
		const result = await lib.getPensionCreditCert({"transactionId":"sample-transactionId"}, { apiKey: "KEY", baseUrl: s.base });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen[0].method, "POST");
		assert.strictEqual(s.seen[0].url, "/rest/get_pension_credit_cert");
		assert.strictEqual(s.seen[0].auth, "Bearer KEY");
		assert.deepStrictEqual(s.seen[0].body, {"transactionId":"sample-transactionId"});
	} finally { s.server.close(); }
});

test("test 옵션은 /test 경로를 호출한다", async function () {
	const s = await serve(function (req, res) { ok(res); });
	try {
		await lib.requestPensionCertBundle({"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider"}, { apiKey: "KEY", baseUrl: s.base, test: true });
		assert.ok(s.seen[0].url.endsWith("/test"));
	} finally { s.server.close(); }
});

test("오류 응답은 ApickError 로 던진다", async function () {
	const s = await serve(function (req, res) { res.statusCode = 400; res.setHeader("content-type", "application/json"); res.end(JSON.stringify({ data: { success: 0, error: "입력 오류", error_code: "BAD_INPUT" }, api: { success: true, cost: 0 } })); });
	try {
		await assert.rejects(lib.requestPensionCertBundle({"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider"}, { apiKey: "KEY", baseUrl: s.base }), function (e) { return e instanceof lib.ApickError && e.code === "BAD_INPUT" && e.status === 400; });
	} finally { s.server.close(); }
});

test("인증키가 없으면 호출 전에 실패한다", async function () {
	const saved = process.env.APICK_API_KEY; delete process.env.APICK_API_KEY;
	try {
		await assert.rejects(lib.requestPensionCertBundle({"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider"}, { baseUrl: "http://127.0.0.1:1" }), function (e) { return e.code === "API_KEY_MISSING"; });
	} finally { if (saved) process.env.APICK_API_KEY = saved; }
});

test("waitForPensionCertBundle 는 처리 중이면 반복해서 조회한다", async function () {
	const s = await serve(function (req, res, n) { if (n < 2) { res.statusCode = 200; res.setHeader("content-type", "application/json"); res.end(JSON.stringify({ data: { status: "AUTH_WAITING", resultAvailable: false, success: 0 } })); } else { ok(res); } });
	try {
		const result = await lib.waitForPensionCertBundle("ID1", { apiKey: "KEY", baseUrl: s.base, intervalMs: 5 });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen.length, 2);
	} finally { s.server.close(); }
});

test("waitForPensionInsolvencyBundle 는 처리 중이면 반복해서 조회한다", async function () {
	const s = await serve(function (req, res, n) { if (n < 2) { res.statusCode = 200; res.setHeader("content-type", "application/json"); res.end(JSON.stringify({ data: { status: "AUTH_WAITING", resultAvailable: false, success: 0 } })); } else { ok(res); } });
	try {
		const result = await lib.waitForPensionInsolvencyBundle("ID1", { apiKey: "KEY", baseUrl: s.base, intervalMs: 5 });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen.length, 2);
	} finally { s.server.close(); }
});

test("waitForPensionCreditCert 는 처리 중이면 반복해서 조회한다", async function () {
	const s = await serve(function (req, res, n) { if (n < 2) { res.statusCode = 200; res.setHeader("content-type", "application/json"); res.end(JSON.stringify({ data: { status: "AUTH_WAITING", resultAvailable: false, success: 0 } })); } else { ok(res); } });
	try {
		const result = await lib.waitForPensionCreditCert("ID1", { apiKey: "KEY", baseUrl: s.base, intervalMs: 5 });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen.length, 2);
	} finally { s.server.close(); }
});
