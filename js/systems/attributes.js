// ============================================================
//  属性分配系统
// ============================================================

const AttributeSystem = {
  /** 显示属性页 */
  show() {
    Game.showPage('attribute');

    // 显示天赋信息（支持多天赋）
    const talents = TalentSystem.confirmedTalents.length > 0 ? TalentSystem.confirmedTalents : [GameState.current.talent];
    let talentHtml = '<div class="text-sm text-gray-400 mb-2">已选天赋：</div>';
    talents.forEach(t => {
      const g = TALENT_GRADE[t.grade];
      talentHtml += `
        <div class="flex items-center gap-2 mb-1.5">
          <span class="grade-tag ${g.tagClass}" style="font-size:0.65rem">${g.name}</span>
          <span class="font-bold text-sm" style="color:${g.color}">${t.name}</span>
          <span class="text-gray-500 text-xs">— ${t.desc}</span>
        </div>`;
    });
    document.getElementById('attrTalentDisplay').innerHTML = talentHtml;

    // 随机生成基础属性
    this.rollBase();
  },

  /** 随机基础属性 */
  rollBase() {
    const base = {};
    for (const attr of ['灵力','体能','心智','名望']) {
      base[attr] = Math.floor(Math.random() * 30) + 5; // 5-34
    }
    base['厄运值'] = Math.floor(Math.random() * 30) + 5; // 5-34

    // 加上所有已选天赋加成
    const talents = TalentSystem.confirmedTalents.length > 0 ? TalentSystem.confirmedTalents : [GameState.current.talent];
    talents.forEach(talent => {
      for (const [attr, val] of Object.entries(talent.effects)) {
        if (base[attr] !== undefined) base[attr] += val;
      }
    });

    // 限制范围
    for (const attr in base) {
      base[attr] = Math.max(0, Math.min(99, base[attr]));
    }

    GameState.current.attrs = base;
    this.render();
  },

  /** 重新随机 */
  reroll() {
    this.rollBase();
    // 添加抖动动画
    const display = document.getElementById('attrDisplay');
    display.style.animation = 'none';
    display.offsetHeight;
    display.style.animation = 'shake 0.5s ease-in-out';
  },

  /** 渲染属性 */
  render() {
    const attrs = GameState.current.attrs;
    let html = '';
    for (const [attr, def] of Object.entries(ATTR_DEFS)) {
      const val = attrs[attr] || 0;
      const pct = Math.min(100, val);
      const threshold = def.thresholds.find(t => val >= t.min && val <= t.max);
      const thresholdLabel = threshold ? threshold.label : '未知';
      const thresholdColor = def.isInverse
        ? (val < 30 ? 'text-re-green' : val < 60 ? 'text-re-orange' : 'text-re-red')
        : (val >= 60 ? 'text-re-green' : val >= 30 ? 'text-re-orange' : 'text-re-red');

      html += `
        <div class="magic-card mb-3 cursor-help" data-tooltip="${attr}">
          <div class="flex justify-between items-center mb-1">
            <span class="font-bold text-sm">${def.icon} ${attr}</span>
            <span class="text-lg font-bold ${thresholdColor}">${val}</span>
          </div>
          <div class="attr-bar mb-1">
            <div class="attr-bar-fill" style="width:${pct}%; background:${def.color}; animation: progressFill 0.8s ease-out;"></div>
          </div>
          <div class="flex justify-between text-xs text-gray-400">
            <span>${thresholdLabel}</span>
            <span>${def.desc}</span>
          </div>
        </div>
      `;
    }
    document.getElementById('attrDisplay').innerHTML = html;
  },

  /** 确认属性，开始人生 */
  confirm() {
    Game.startSimulation();
  },
};
