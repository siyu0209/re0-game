// ============================================================
//  死亡系统
// ============================================================

const DeathSystem = {
  /** 显示死亡页 */
  show(reason, detail, isNatural) {
    Game.showPage('death');
    document.getElementById('deathReason').textContent = reason;

    const gs = GameState.current;
    const hasReturn = gs.talent && gs.talent.id === 'death_return';
    const isNaturalDeath = isNatural;

    document.getElementById('deathDetail').innerHTML = `
      <div class="space-y-3">
        <p class="text-gray-300">${detail || '你的生命走到了尽头。'}</p>
        <div class="magic-divider"></div>
        <div class="grid grid-cols-2 gap-2 text-sm">
          <div class="text-gray-400">终年</div><div class="text-right">${gs.age}岁</div>
          <div class="text-gray-400">回合数</div><div class="text-right">${gs.round}</div>
          <div class="text-gray-400">死亡回归</div><div class="text-right">${gs.returnCount}次</div>
        </div>
      </div>
    `;

    // 自然死亡不显示回归选项
    if (hasReturn && !isNaturalDeath) {
      document.getElementById('deathReturnOption').classList.remove('hidden');
      document.getElementById('btnDeathEnd').classList.add('hidden');
    } else {
      document.getElementById('deathReturnOption').classList.add('hidden');
      document.getElementById('btnDeathEnd').classList.remove('hidden');
    }
  },

  /** 使用死亡回归 */
  useReturn() {
    const gs = GameState.current;
    gs.returnCount++;
    gs.isDead = false;
    gs.deathReason = '';
    gs.厄运值 = Math.min(99, gs.厄运值 + 10);

    // 更新存档
    const save = SaveManager.load();
    save.returnTotalCount++;
    SaveManager.save(save);

    // 回溯到之前的状态（简化：回退5岁）
    gs.age = Math.max(0, gs.age - 5);
    gs.totalAge = gs.age;
    gs.stage = AGE_STAGES.find(s => gs.age >= s.ageRange[0] && gs.age <= s.ageRange[1])
               || AGE_STAGES[0];
    gs.round = Math.max(0, gs.round - 2);

    // 闪屏效果
    const overlay = document.getElementById('deathOverlay');
    overlay.style.background = 'rgba(124,77,255,0.3)';
    setTimeout(() => { overlay.style.background = 'transparent'; }, 500);

    // 回到模拟页
    Game.showPage('sim');
    EventEngine.updateSimUI();

    // 重置事件区
    document.getElementById('eventArea').innerHTML = `
      <div class="text-center">
        <div class="text-3xl mb-2">🔄</div>
        <p class="text-re-purple-light font-bold">死亡回归发动！</p>
        <p class="text-gray-400 text-sm mt-1">你回溯到了${gs.age}岁。记忆中残留着死亡的恐惧...</p>
        <p class="text-re-red text-xs mt-2">⚠️ 厄运值+10（当前：${gs.attrs.厄运值}）</p>
      </div>
    `;
    document.getElementById('eventChoices').innerHTML = '';
    document.getElementById('btnAdvance').disabled = false;
    document.getElementById('btnAdvance').classList.remove('opacity-50');
  },
};
