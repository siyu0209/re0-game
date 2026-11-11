// ============================================================
//  解释弹窗系统（PC悬停 + 手机点击）
// ============================================================

const TooltipManager = {
  init() {
    const tooltip = document.getElementById('tooltip');
    let isMobile = 'ontouchstart' in window;

    // PC端：鼠标悬停
    if (!isMobile) {
      document.addEventListener('mouseover', (e) => {
        const el = e.target.closest('[data-tooltip]');
        if (el) {
          const key = el.getAttribute('data-tooltip');
          const text = ATTR_TOOLTIPS[key];
          if (text) {
            tooltip.textContent = text;
            tooltip.classList.add('show');
            this.position(e);
          }
        }
      });
      document.addEventListener('mousemove', (e) => {
        const el = e.target.closest('[data-tooltip]');
        if (el) this.position(e);
      });
      document.addEventListener('mouseout', (e) => {
        const el = e.target.closest('[data-tooltip]');
        if (el) tooltip.classList.remove('show');
      });
    }

    // 手机端：点击显示
    if (isMobile) {
      document.addEventListener('click', (e) => {
        const el = e.target.closest('[data-tooltip]');
        if (el) {
          e.stopPropagation();
          const key = el.getAttribute('data-tooltip');
          const text = ATTR_TOOLTIPS[key];
          if (text) {
            if (tooltip.classList.contains('show') && tooltip._key === key) {
              tooltip.classList.remove('show');
            } else {
              tooltip.textContent = text;
              tooltip._key = key;
              tooltip.classList.add('show');
              const rect = el.getBoundingClientRect();
              tooltip.style.left = Math.min(rect.left, window.innerWidth - 310) + 'px';
              tooltip.style.top = (rect.bottom + 8) + 'px';
            }
          }
        } else {
          tooltip.classList.remove('show');
        }
      });
    }
  },

  position(e) {
    const tooltip = document.getElementById('tooltip');
    let x = e.clientX + 15;
    let y = e.clientY + 15;
    if (x + 310 > window.innerWidth) x = e.clientX - 310;
    if (y + 200 > window.innerHeight) y = e.clientY - 200;
    tooltip.style.left = x + 'px';
    tooltip.style.top = y + 'px';
  },
};
