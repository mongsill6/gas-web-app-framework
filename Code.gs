/**
 * GAS Web App Framework — Code.gs
 * doGet() HTML 서빙 + API 라우터
 */

function doGet(e) {
  // 인증 체크
  if (APP_CONFIG.auth.enabled) {
    const email = Session.getActiveUser().getEmail();
    if (!email) {
      return HtmlService.createHtmlOutput('<h2>로그인이 필요합니다</h2>');
    }
    const domains = APP_CONFIG.auth.allowedDomains;
    if (domains.length > 0) {
      const domain = email.split('@')[1];
      if (!domains.includes(domain)) {
        return HtmlService.createHtmlOutput('<h2>접근 권한이 없습니다</h2>');
      }
    }
  }

  const template = HtmlService.createTemplateFromFile('Index');
  return template.evaluate()
    .setTitle(APP_CONFIG.title)
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/**
 * HTML 파일 포함 헬퍼 (모듈화)
 */
function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

// ============================================================
// API 핸들러 — google.script.run 으로 호출할 서버 함수들
// ============================================================

/**
 * 앱 설정 반환
 */
function getAppConfig() {
  return APP_CONFIG;
}

/**
 * 현재 사용자 정보
 */
function getCurrentUser() {
  const email = Session.getActiveUser().getEmail();
  return { email: email || 'anonymous' };
}

/**
 * 범용 API 라우터
 * 클라이언트에서 api('methodName', params) 형태로 호출
 */
function apiRouter(method, params) {
  const handlers = {
    'getData': _handleGetData,
    'saveData': _handleSaveData,
    'deleteData': _handleDeleteData,
  };

  if (!handlers[method]) {
    throw new Error(`Unknown API method: ${method}`);
  }
  return handlers[method](params);
}

// --- 샘플 핸들러 (커스터마이징 영역) ---

function _handleGetData(params) {
  // 예: 스프레드시트에서 데이터 읽기
  return { success: true, data: [], message: 'getData 호출 성공' };
}

function _handleSaveData(params) {
  return { success: true, message: 'saveData 호출 성공' };
}

function _handleDeleteData(params) {
  return { success: true, message: 'deleteData 호출 성공' };
}
