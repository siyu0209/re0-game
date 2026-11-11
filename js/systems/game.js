// ============================================================
//  主游戏控制器
// ============================================================

const Game = {
  /** 显示页面 */
  showPage(pageId) {
    document.querySelectorAll('.game-page').forEach(p => p.classList.remove('active'));
    const page = document.getElementById('page-' + pageId);
    if (page) {
      page.classList.add('active');
      page.style.animation = 'none';
      page.offsetHeight;
      page.style.animation = 'fadeIn 0.4s ease-out';
    }

    // 特殊页面初始化
    if (pageId === 'home') this.updateHomeStats();
    if (pageId === 'collection') CollectionSystem.render();
    if (pageId === 'settings') this.updateSettings();

    // 滚动到顶部
    window.scrollTo(0, 0);
  },

  /** 更新首页统计 */
  updateHomeStats() {
    const save = SaveManager.load();
    document.getElementById('statPlayCount').textContent = save.playCount;
    document.getElementById('statUnlocked').textContent = (save.unlockedEndings || []).length;
    document.getElementById('statDeathCount').textContent = save.deathCount;
  },

  /** 更新设置页 */
  updateSettings() {
    const save = SaveManager.load();
    document.getElementById('settPlayCount').textContent = save.playCount;
    document.getElementById('settDeathCount').textContent = save.deathCount;
    document.getElementById('settReturnCount').textContent = save.returnTotalCount;
    document.getElementById('settUnlocked').textContent = `${(save.unlockedEndings||[]).length} / ${ENDINGS.length}`;
    document.getElementById('settHiddenTalent').textContent = save.playCount >= 10 ? '✅ 已解锁' : `🔒 需重开${10 - save.playCount}次`;
  },

  /** 开始新游戏 */
  start() {
    GameState.init();
    TalentSystem.currentTalent = null;
    TalentSystem.confirmedTalents = [];
    TalentSystem.drawnTalents = [];
    TalentSystem.selectedIndices = [];

    // 重置天赋页
    document.getElementById('talentDrawArea').classList.remove('hidden');
    document.getElementById('talentResult').classList.add('hidden');

    // 更新存档
    const save = SaveManager.load();
    save.playCount++;
    SaveManager.save(save);

    this.showPage('talent');
  },

  /** 开始模拟 */
  startSimulation() {
    this.showPage('sim');

    // 初始化模拟页
    const gs = GameState.current;
    gs.stage = AGE_STAGES[0];
    gs.age = 0;

    document.getElementById('eventArea').innerHTML = `
      <div class="text-center">
        <div class="text-4xl mb-3 animate-float">🔄</div>
        <p class="text-re-purple-light font-bold text-lg">你的人生开始了</p>
        <p class="text-gray-400 text-sm mt-2">你出生于${gs.talent.name}家庭</p>
        <p class="text-gray-500 text-xs mt-1">点击"推进人生"开始你的人生旅程</p>
      </div>
    `;
    document.getElementById('eventChoices').innerHTML = '';
    document.getElementById('btnAdvance').disabled = false;
    document.getElementById('btnAdvance').classList.remove('opacity-50');

    EventEngine.updateSimUI();
  },

  /** 结束人生 */
  endLife() {
    const gs = GameState.current;
    const ending = EndingCalculator.calculate();

    // 保存解锁结局
    const save = SaveManager.load();
    if (!save.unlockedEndings.includes(ending.id)) {
      save.unlockedEndings.push(ending.id);
    }
    SaveManager.save(save);

    // 显示结局页
    this.showPage('ending');

    // 结局品级对应的emoji
    const gradeEmojis = { common:'🏠', good:'⚔️', rare:'🌟', epic:'👑', legend:'🔮', tragic:'💀', funny:'🎭', hidden:'🌀' };
    const gradeNames = { common:'普通结局', good:'良好结局', rare:'稀有结局', epic:'史诗结局', legend:'传说结局', tragic:'悲剧结局', funny:'搞笑结局', hidden:'隐藏终极结局' };
    const gradeInfo = TALENT_GRADE[ending.grade] || { color: '#9E9E9E', tagClass: 'grade-common' };

    document.getElementById('endingEmoji').textContent = gradeEmojis[ending.category === '悲剧' ? 'tragic' : ending.category === '搞笑' ? 'funny' : ending.category === '隐藏终极' ? 'hidden' : ending.grade] || '🏁';
    document.getElementById('endingTitle').textContent = ending.name;
    document.getElementById('endingGrade').className = `grade-tag ${gradeInfo.tagClass}`;
    document.getElementById('endingGrade').textContent = gradeNames[ending.category === '悲剧' ? 'tragic' : ending.category === '搞笑' ? 'funny' : ending.category === '隐藏终极' ? 'hidden' : ending.grade] || '结局';

    document.getElementById('endingContent').innerHTML = `
      <div class="text-center mb-4">
        <p class="text-gray-200 text-lg leading-relaxed">${ending.desc}</p>
        <p class="text-re-gold text-base mt-3 italic">"${ending.comment}"</p>
      </div>
    `;

    // 人生回顾
    document.getElementById('lifeReview').innerHTML = `
      <h3 class="text-re-purple-light font-bold mb-3 text-center">📜 人生回顾</h3>
      <div class="grid grid-cols-2 gap-3 text-sm">
        <div class="flex justify-between"><span class="text-gray-400">终年</span><span>${gs.totalAge}岁</span></div>
        <div class="flex justify-between"><span class="text-gray-400">回合数</span><span>${gs.round}</span></div>
        <div class="flex justify-between"><span class="text-gray-400">天赋</span><span>${(TalentSystem.confirmedTalents.length > 0 ? TalentSystem.confirmedTalents : [gs.talent]).map(t => `<span style="color:${TALENT_GRADE[t.grade].color}">${t.name}</span>`).join('+')}</span></div>
        <div class="flex justify-between"><span class="text-gray-400">死亡回归</span><span>${gs.returnCount}次</span></div>
        <div class="flex justify-between"><span class="text-gray-400">灵力</span><span>${gs.attrs.灵力}</span></div>
        <div class="flex justify-between"><span class="text-gray-400">体能</span><span>${gs.attrs.体能}</span></div>
        <div class="flex justify-between"><span class="text-gray-400">心智</span><span>${gs.attrs.心智}</span></div>
        <div class="flex justify-between"><span class="text-gray-400">名望</span><span>${gs.attrs.名望}</span></div>
        <div class="flex justify-between"><span class="text-gray-400">厄运值</span><span class="text-re-red">${gs.attrs.厄运值}</span></div>
        <div class="flex justify-between"><span class="text-gray-400">事件数</span><span>${gs.eventCount}</span></div>
      </div>
      ${gs.achievement.length > 0 ? `
        <div class="magic-divider"></div>
        <div class="text-center">
          <p class="text-re-gold text-sm">🏆 获得成就: ${gs.achievement.join(', ')}</p>
        </div>
      ` : ''}
    `;

    // 解锁提示
    const unlockDiv = document.getElementById('unlockNotice');
    const isNewEnding = !save.unlockedEndings || save.unlockedEndings.length <= (save.unlockedEndings.indexOf(ending.id) + 1);
    // 简单判断：如果结局ID之前不在存档中就是新解锁
    if (save.unlockedEndings && save.unlockedEndings.includes(ending.id)) {
      unlockDiv.style.display = 'block';
      unlockDiv.innerHTML = `
        <div class="text-center">
          <p class="text-re-gold font-bold">🔓 结局已记录到图鉴！</p>
          <p class="text-gray-400 text-sm mt-1">"${ending.name}"</p>
          <p class="text-gray-500 text-xs mt-1">当前已解锁: ${save.unlockedEndings.length} / ${ENDINGS.length}</p>
        </div>
      `;
    }
  },

  /** 重新开始 */
  restart() {
    this.start();
  },

  /** 清除所有数据 */
  resetAll() {
    if (confirm('确定要清除所有数据吗？\n包括游玩次数、解锁结局、成就等。\n此操作不可撤销！')) {
      SaveManager.clear();
      this.showPage('home');
      this.updateHomeStats();
    }
  },
};
