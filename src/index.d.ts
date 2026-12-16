export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface RequestPensionCertBundleInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 발급 언어. K 국문(기본) · E 영문 */
	lang?: string;
	/** 발급 용도. 01 개인 확인용(기본) · 02 공공기관 제출용 · 03 금융기관 제출용 · 04 기타 */
	purpose?: string;
	/** true 이면 증명서 PDF를 함께 발급합니다. 기본 false(조회만) */
	pdf?: boolean;
	/** 발급 형식. json 조회값만(기본) · pdf PDF만 · both 둘 다 */
	format?: string;
	/** 주민등록번호 뒤 6자리 가림. 기본 true(부분표출) */
	maskRrn?: boolean;
	/** 사업장관리번호. 생략하면 가장 최근 사업장으로 발급합니다. */
	workplaceNo?: string;
	/** 조회 시작 연도 4자리. 기본 1988 */
	fromYear?: string;
	/** 조회 끝 연도 4자리. 기본 올해 */
	toYear?: string;
}
/** 연금 증명서 통합 조회 요청 */
export function requestPensionCertBundle(input: RequestPensionCertBundleInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetPensionCertBundleInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 연금 증명서 통합 조회 결과 조회 */
export function getPensionCertBundle(input: GetPensionCertBundleInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestPensionInsolvencyBundleInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 발급 용도. 01 개인 확인용(기본) · 02 공공기관 제출용 · 03 금융기관 제출용 · 04 기타 */
	purpose?: string;
	/** true 이면 증명서 PDF를 함께 발급합니다. 기본 false(조회만) */
	pdf?: boolean;
	/** 발급 형식. json 조회값만(기본) · pdf PDF만 · both 둘 다 */
	format?: string;
	/** 발급 언어. K 국문(기본) · E 영문 */
	lang?: string;
	/** 주민등록번호 뒤 6자리 가림. 기본 true(부분표출) */
	maskRrn?: boolean;
}
/** 개인회생 연금 증빙 통합 조회 요청 */
export function requestPensionInsolvencyBundle(input: RequestPensionInsolvencyBundleInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetPensionInsolvencyBundleInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 개인회생 연금 증빙 통합 조회 결과 조회 */
export function getPensionInsolvencyBundle(input: GetPensionInsolvencyBundleInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestPensionCreditCertInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal */
	business_type?: string;
	/** 귀속연도 4자리(최근 5년) */
	year: string;
	/** 사용용도 코드 2자리. 모르면 99(기타)를 보냅니다. */
	use_purpose: string;
	/** 제출처 코드 2자리. 모르면 99(기타)를 보냅니다. */
	submit_to: string;
	/** 교부방법(06 프린터·10 화면·04 팩스·12 전자문서지갑). 문서는 응답으로 받으므로 보통 06 을 보냅니다. */
	delivery: string;
	/** 주소 공개 여부 Y/N(생략 시 N) */
	address_open_yn?: string;
	/** 주민등록번호 공개 여부 Y/N(생략 시 N) */
	resno_open_yn?: string;
	/** 발급희망수량 1~5(생략 시 1) */
	quantity?: string;
	/** 이메일(미입력 시 회원정보) */
	email?: string;
	/** 팩스번호(팩스 발송 시 필수) */
	fax_no?: string;
	/** 응답 형식(pdf=PDF만·json=PDF를 JSON으로 파싱·both=둘 다, 기본 both) */
	format?: string;
}
/** 연금보험료 소득세액 공제확인서 조회 요청 */
export function requestPensionCreditCert(input: RequestPensionCreditCertInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetPensionCreditCertInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 연금보험료 소득세액 공제확인서 조회 결과 조회 */
export function getPensionCreditCert(input: GetPensionCreditCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export function waitForPensionCertBundle(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForPensionInsolvencyBundle(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForPensionCreditCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export interface ApickClient {
	requestPensionCertBundle(input: RequestPensionCertBundleInput, options?: ApickOptions): Promise<ApickResponse>;
	getPensionCertBundle(input: GetPensionCertBundleInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestPensionInsolvencyBundle(input: RequestPensionInsolvencyBundleInput, options?: ApickOptions): Promise<ApickResponse>;
	getPensionInsolvencyBundle(input: GetPensionInsolvencyBundleInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestPensionCreditCert(input: RequestPensionCreditCertInput, options?: ApickOptions): Promise<ApickResponse>;
	getPensionCreditCert(input: GetPensionCreditCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	waitForPensionCertBundle(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForPensionInsolvencyBundle(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForPensionCreditCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof requestPensionCertBundle;
export default main;
