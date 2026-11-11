// ============================================================
//  初始化
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  EventEngine.init();
  TooltipManager.init();
  Game.updateHomeStats();

  // 隐藏加载画面
  setTimeout(() => {
    document.getElementById('loadingScreen').classList.add('hide');
    setTimeout(() => document.getElementById('loadingScreen').remove(), 500);
  }, 800);
});
