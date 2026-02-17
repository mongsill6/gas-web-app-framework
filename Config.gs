/**
 * 앱 설정
 */
const APP_CONFIG = {
  title: 'GAS Web App',
  version: '1.0.0',
  themeColor: '#4285f4',
  darkThemeColor: '#1a73e8',
  
  // 인증 설정
  auth: {
    enabled: false,           // true면 Google 로그인 필수
    allowedDomains: [],       // 빈 배열이면 모든 도메인 허용, ['company.com'] 형태로 제한
  },
  
  // 라우트 정의
  routes: {
    '/':          { title: '홈',        icon: '🏠', component: 'home' },
    '/dashboard': { title: '대시보드',   icon: '📊', component: 'dashboard' },
    '/settings':  { title: '설정',      icon: '⚙️', component: 'settings' },
  },
  
  // 사이드바 메뉴 (routes 키 순서대로 자동 생성하거나 여기서 커스텀)
  sidebarMenu: ['/', '/dashboard', '/settings'],
};
