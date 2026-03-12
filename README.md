# AI 워크 스마트 — 랜딩 페이지

직장인을 위한 실무 AI 협업 크리에이터의 모바일 최적화 랜딩 페이지입니다.

---

## 프로젝트 개요

AI 활용이 막막한 직장인에게 실무에 바로 적용 가능한 AI 협업 방법을 소개하고, 커피챗 신청으로 연결하는 단일 페이지 사이트입니다.

---

## 파일 구조

```
landing-page/
├── index.html   # 페이지 마크업 (Hero / Mission / Topics / CTA / Footer)
├── style.css    # 디자인 시스템 및 컴포넌트 스타일
└── script.js    # 스크롤 리빌 애니메이션 + 커피챗 버튼 동작
```

---

## 주요 섹션

| 섹션 | 설명 |
|------|------|
| **Hero** | 소개 문구 + 커피챗 CTA 버튼 |
| **Mission** | "반복 업무는 AI에게, 당신은 가치 있는 일로" 핵심 메시지 |
| **Topics** | 3가지 주요 콘텐츠 카드 (AI 활용 / 자동화 / 데이터) |
| **CTA** | 커피챗 신청 버튼 (Google Forms 연동) |

---

## 기술 스택

- **HTML5 / CSS3 / Vanilla JS** — 별도 프레임워크 없음
- **Google Fonts** — Noto Sans KR, Outfit
- **IntersectionObserver API** — 스크롤 리빌 애니메이션
- **모바일 퍼스트** — 기준 너비 480px, 반응형 지원

---

## 커피챗 신청 링크 변경 방법

`script.js` 파일 내 상수를 수정합니다.

```js
// script.js
const GOOGLE_FORM_URL = 'https://forms.gle/YOUR_FORM_ID';
```

---

## 로컬 실행

별도 빌드 과정 없이 `index.html`을 브라우저에서 바로 열면 됩니다.

```bash
# VS Code Live Server 사용 시
# index.html 우클릭 → Open with Live Server
```

---

## 디자인 토큰

색상·그림자·여백 등 디자인 값은 `style.css` 최상단 `:root` 블록에서 일괄 관리합니다.

```css
:root {
  --clr-primary:  #5b4fcf;  /* 브랜드 메인 컬러 (인디고-바이올렛) */
  --clr-bg:       #f8f7ff;
  --font-display: 'Outfit', 'Noto Sans KR', sans-serif;
  /* ... */
}
```
