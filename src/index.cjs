'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	requestPensionCertBundle: { path: "/rest/req_nps_cert_bundle", method: "POST" },
	getPensionCertBundle: { path: "/rest/get_nps_cert_bundle", method: "POST" },
	requestPensionInsolvencyBundle: { path: "/rest/req_nps_insolvency_bundle", method: "POST" },
	getPensionInsolvencyBundle: { path: "/rest/get_nps_insolvency_bundle", method: "POST" },
	requestPensionCreditCert: { path: "/rest/req_pension_credit_cert", method: "POST" },
	getPensionCreditCert: { path: "/rest/get_pension_credit_cert", method: "POST" },
};

/** 연금 증명서 통합 조회 요청 */
function requestPensionCertBundle(input, options) {
	return request(OPS.requestPensionCertBundle, input, options);
}

/** 연금 증명서 통합 조회 결과 조회 */
function getPensionCertBundle(input, options) {
	return request(OPS.getPensionCertBundle, input, options);
}

/** 개인회생 연금 증빙 통합 조회 요청 */
function requestPensionInsolvencyBundle(input, options) {
	return request(OPS.requestPensionInsolvencyBundle, input, options);
}

/** 개인회생 연금 증빙 통합 조회 결과 조회 */
function getPensionInsolvencyBundle(input, options) {
	return request(OPS.getPensionInsolvencyBundle, input, options);
}

/** 연금보험료 소득세액 공제확인서 조회 요청 */
function requestPensionCreditCert(input, options) {
	return request(OPS.requestPensionCreditCert, input, options);
}

/** 연금보험료 소득세액 공제확인서 조회 결과 조회 */
function getPensionCreditCert(input, options) {
	return request(OPS.getPensionCreditCert, input, options);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForPensionCertBundle(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getPensionCertBundle({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForPensionInsolvencyBundle(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getPensionInsolvencyBundle({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForPensionCreditCert(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getPensionCreditCert({ transactionId: id }, opts);
	}, opts);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		requestPensionCertBundle: bind(requestPensionCertBundle),
		getPensionCertBundle: bind(getPensionCertBundle),
		requestPensionInsolvencyBundle: bind(requestPensionInsolvencyBundle),
		getPensionInsolvencyBundle: bind(getPensionInsolvencyBundle),
		requestPensionCreditCert: bind(requestPensionCreditCert),
		getPensionCreditCert: bind(getPensionCreditCert),
		waitForPensionCertBundle: function (id, options) { return waitForPensionCertBundle(id, Object.assign({}, base, options)); },
		waitForPensionInsolvencyBundle: function (id, options) { return waitForPensionInsolvencyBundle(id, Object.assign({}, base, options)); },
		waitForPensionCreditCert: function (id, options) { return waitForPensionCreditCert(id, Object.assign({}, base, options)); },
	};
}

module.exports = requestPensionCertBundle;
module.exports.default = requestPensionCertBundle;
Object.assign(module.exports, { requestPensionCertBundle, getPensionCertBundle, requestPensionInsolvencyBundle, getPensionInsolvencyBundle, requestPensionCreditCert, getPensionCreditCert, waitForPensionCertBundle, waitForPensionInsolvencyBundle, waitForPensionCreditCert, createClient, ApickError });
