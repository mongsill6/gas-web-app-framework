# GAS Web App Framework

Google Apps Script의 HtmlService 기반 **풀스택 SPA 웹앱 보일러플레이트**입니다.

## ✨ 주요 기능

- 📦 `HtmlService.createTemplateFromFile()`로 **모듈화된 HTML** 구조
- 🔀 **Hash-based SPA 라우팅** (`#/dashboard`, `#/settings` 등)
- 🔗 `google.script.run` **Promise 래퍼** (에러 핸들링 포함)
- 📱 **반응형 CSS** (모바일 완벽 대응)
- 🌙 **다크/라이트 테마** 토글 (localStorage 저장)
- ⏳ **로딩 스피너** & **토스트 알림** UI 컴포넌트

## 📁 파일 구조

```
├── appsscript.json    # GAS 매니페스트 (OAuth 스코프)
├── Code.gs            # doGet(), include(), API 라우터
├── Config.gs          # 앱 설정 (제목, 테마, 라우트, 인증)
├── Index.html         # 메인 레이아웃 (navbar, sidebar, content)
├── Styles.html        # CSS (반응형, 다크/라이트 테마)
├── Router.html        # SPA 라우터 + google.script.run 래퍼
├── LICENSE            # MIT
└── README.md          # 이 파일
```

## 🚀 설치법

### 1. Google Apps Script 프로젝트 생성

1. [script.google.com](https://script.google.com)에서 새 프로젝트 생성
2. 기본 `Code.gs` 내용을 이 프로젝트의 `Code.gs`로 교체
3. **파일 추가**: `Config.gs`, `Index.html`, `Styles.html`, `Router.html`을 각각 생성하고 내용 복사

### 2. 배포

1. **배포** → **새 배포** 클릭
2. 유형: **웹 앱** 선택
3. 실행 주체: **배포하는 사용자**
4. 액세스 권한: 필요에 따라 설정
5. **배포** 클릭 → URL 복사하여 접속

### 3. clasp 사용 (선택)

```bash
npm install -g @google/clasp
clasp login
clasp create --type webapp
# 파일 복사 후
clasp push
clasp deploy
```

## 🛠 커스터마이징 가이드

### 라우트 추가

`Config.gs`에서 라우트를 추가하고, `Router.html`의 `pageComponents`에 컴포넌트를 정의하세요:

```javascript
// Config.gs
routes: {
  '/inventory': { title: '재고관리', icon: '📦', component: 'inventory' },
}

// Router.html - pageComponents 객체 안에
inventory: () => `
  <div class="card">
    <div class="card__title">📦 재고 관리</div>
    <div id="inventory-table"></div>
  </div>`,
```

### 서버 API 추가

`Code.gs`의 `apiRouter` handlers에 새 메서드를 추가하세요:

```javascript
const handlers = {
  'getInventory': _handleGetInventory,
};

function _handleGetInventory(params) {
  const sheet = SpreadsheetApp.openById('SHEET_ID').getSheetByName('재고');
  const data = sheet.getDataRange().getValues();
  return { success: true, data: data };
}
```

### 인증 활성화

`Config.gs`에서 설정:

```javascript
auth: {
  enabled: true,
  allowedDomains: ['yourcompany.com'],  // 회사 도메인 제한
}
```

## 🛒 이커머스 활용 예시

### 1. 사내 재고 관리 웹앱

Google Sheets를 DB로 활용하여 실시간 재고 현황을 웹앱으로 관리합니다.

- 재고 수량 조회/수정
- 입출고 이력 기록
- 재고 부족 알림 (임계값 설정)
- 바코드 스캔 입력 (모바일 카메라 연동)

```javascript
// Config.gs에 라우트 추가
'/inventory': { title: '재고관리', icon: '📦', component: 'inventory' },
'/stock-in':  { title: '입고',    icon: '📥', component: 'stockIn' },
'/stock-out': { title: '출고',    icon: '📤', component: 'stockOut' },
```

### 2. 주문 현황 대시보드

쇼핑몰 주문 데이터를 스프레드시트에 집계하여 실시간 대시보드로 표시합니다.

- 일별/주별/월별 주문 건수 & 매출
- 채널별 주문 비율 (쿠팡, 네이버, 자사몰)
- 미처리 주문 알림
- 배송 상태 추적

### 3. 가격 모니터링 뷰어

경쟁사 가격 데이터를 수집하여 비교 분석합니다.

- 자사/경쟁사 가격 비교표
- 가격 변동 이력 차트
- 최저가 알림 설정
- 마켓플레이스별 가격 현황

### 4. 프로모션 성과 리포트

프로모션 캠페인의 성과를 시각화합니다.

- 프로모션별 매출/주문 집계
- ROI 분석
- 기간별 비교 차트
- 자동 리포트 생성 & 이메일 발송

## 📝 클라이언트에서 API 호출 예시

```javascript
// Promise 기반 서버 호출
const result = await App.api('getData', { category: '전자제품' });

// 로딩 스피너 + 에러 핸들링
App.showSpinner();
try {
  const data = await App.serverCall('getCurrentUser');
  App.toast(`안녕하세요, ${data.email}님!`);
} catch (err) {
  App.toast('❌ 오류: ' + err.message);
} finally {
  App.hideSpinner();
}
```

## 📄 라이선스

MIT License
