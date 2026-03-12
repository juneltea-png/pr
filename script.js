/**
 * AI 워크 스마트 – 모바일 랜딩 페이지
 */

document.addEventListener('DOMContentLoaded', () => {
  initReveal();
  initCoffeeChat();
});

/* ── Scroll Reveal ── */
function initReveal() {
  const targets = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -40px 0px', threshold: 0.08 }
  );

  targets.forEach((el) => observer.observe(el));
}

/* ── Coffee Chat Button ── */
function initCoffeeChat() {
  const GOOGLE_FORM_URL = 'https://forms.gle/9FzCYri8KT5yE2qM6';

  const buttons = document.querySelectorAll('#coffeeChatBtn, .hero-cta-btn');

  buttons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const target = e.currentTarget;

      // hero 버튼은 #cta 앵커이므로 스크롤만 처리
      if (target.classList.contains('hero-cta-btn')) return;

      e.preventDefault();

      if (GOOGLE_FORM_URL === '#') {
        showToast('커피챗 신청이 곧 오픈됩니다! 🎉');
      } else {
        window.open(GOOGLE_FORM_URL, '_blank', 'noopener,noreferrer');
      }
    });
  });
}

/* ── Toast Notification ── */
function showToast(message) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  toast.setAttribute('aria-live', 'polite');
  toast.textContent = message;

  Object.assign(toast.style, {
    position: 'fixed',
    bottom: '32px',
    left: '50%',
    transform: 'translateX(-50%) translateY(20px)',
    background: '#1a1833',
    color: '#fff',
    padding: '12px 22px',
    borderRadius: '9999px',
    fontSize: '.875rem',
    fontWeight: '600',
    fontFamily: "'Noto Sans KR', sans-serif",
    boxShadow: '0 8px 28px rgba(0,0,0,.22)',
    whiteSpace: 'nowrap',
    opacity: '0',
    transition: 'opacity .3s ease, transform .3s ease',
    zIndex: '9999',
  });

  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateX(-50%) translateY(0)';
    });
  });

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(10px)';
    setTimeout(() => toast.remove(), 320);
  }, 3000);
}
