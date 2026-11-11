// ============================================================
//  天赋抽取系统
// ============================================================

const TalentSystem = {
  /** @type {object|null} 最终确认的天赋（数组，最多3个） */
  currentTalent: null, // 兼容旧引用，确认后设为第一个
  confirmedTalents: [],
  /** @type {object[]} 本次抽取的天赋池 */
  drawnTalents: [],
  /** @type {number[]} 选中索引列表 */
  selectedIndices: [],

  /** 天赋冲突定义：id对互斥 */
  CONFLICTS: [
    ['witch_curse', 'doom_luck'],           // 两个诅咒不叠加
    ['witch_curse', 'world_reject'],         // 诅咒与排斥不叠加
    ['doom_luck', 'world_reject'],           // 厄运缠身与排斥不叠加
    ['doom_luck', 'fate_deflect'],           // 厄运缠身 vs 命运偏折
    ['mana_block', 'high_magic'],            // 玛那阻塞 vs 高阶魔法
    ['mana_block', 'archmage'],              // 玛那阻塞 vs 大魔法使
    ['mana_block', 'spirit_contract'],       // 玛那阻塞 vs 精灵契约
    ['mana_block', 'magic_beginner'],        // 玛那阻塞 vs 低阶魔法学徒
    ['mana_block', 'mana_sense'],            // 玛那阻塞 vs 玛那感知
    ['mana_block', 'mana_regen'],            // 玛那阻塞 vs 高速回复
    ['fragile_mind', 'mental_wall'],         // 精神脆弱 vs 超强壁垒
    ['fragile_mind', 'strong_mind'],         // 精神脆弱 vs 精神强韧
    ['fragile_mind', 'miasma_resist'],       // 精神脆弱 vs 抗瘴体质
    ['world_reject', 'royal_blood'],         // 被排斥 vs 王族血脉
    ['world_reject', 'merchant_heir'],       // 被排斥 vs 商会少主
  ],

  /** 检查两天赋是否冲突 */
  isConflict(idA, idB) {
    return this.CONFLICTS.some(([a, b]) =>
      (a === idA && b === idB) || (a === idB && b === idA));
  },

  /** 检查新天赋是否与已选天赋冲突 */
  hasConflictWithSelected(newId) {
    return this.selectedIndices.some(i => this.isConflict(this.drawnTalents[i].id, newId));
  },

  /** 从池中加权随机抽取一个天赋 */
  _pickOne(pool) {
    const totalWeight = pool.reduce((sum, p) => sum + p.weight, 0);
    let rand = Math.random() * totalWeight;
    for (const p of pool) {
      rand -= p.weight;
      if (rand <= 0) return p.talent;
    }
    return pool[pool.length - 1].talent;
  },

  /** 抽取8张天赋卡牌 */
  draw() {
    const save = SaveManager.load();
    const hasLoopObserver = save.playCount >= 10;

    let pool = [];
    for (const [grade, info] of Object.entries(TALENT_GRADE)) {
      if (grade === 'legend') {
        const legends = TALENTS.filter(t => t.grade === 'legend' && (t.id !== 'loop_observer' || hasLoopObserver));
        for (const t of legends) pool.push({ talent: t, weight: info.weight / legends.length });
      } else {
        const talents = TALENTS.filter(t => t.grade === grade);
        for (const t of talents) pool.push({ talent: t, weight: info.weight / talents.length });
      }
    }

    // 抽取8张不重复的天赋卡牌
    this.drawnTalents = [];
    const usedIds = new Set();
    let attempts = 0;
    while (this.drawnTalents.length < 8 && attempts < 300) {
      const t = this._pickOne(pool);
      if (!usedIds.has(t.id)) {
        usedIds.add(t.id);
        this.drawnTalents.push(t);
      }
      attempts++;
    }

    this.selectedIndices = [];
    this.confirmedTalents = [];
    this.currentTalent = null;
    this.showCards();
  },

  /** 展示8张天赋卡牌 */
  showCards() {
    document.getElementById('talentDrawArea').classList.add('hidden');
    document.getElementById('talentResult').classList.remove('hidden');

    const grid = document.getElementById('talentGrid');
    grid.innerHTML = this.drawnTalents.map((t, i) => {
      const g = TALENT_GRADE[t.grade];
      const effectParts = [];
      for (const [attr, val] of Object.entries(t.effects)) {
        if (val !== 0) {
          const sign = val > 0 ? '+' : '';
          const color = val > 0 ? '#00E676' : '#FF1744';
          effectParts.push(`<span style="color:${color};font-size:0.7rem">${attr}${sign}${val}</span>`);
        }
      }
      return `
        <div class="talent-select-card ${g.cssClass}" id="talentCard_${i}" onclick="TalentSystem.toggle(${i})" style="animation-delay:${i*0.06}s">
          <div class="text-center mb-1.5">
            <span class="grade-tag ${g.tagClass}" style="font-size:0.65rem">${g.name}</span>
          </div>
          <h4 class="text-sm font-bold text-center mb-1" style="color:${g.color}">${t.name}</h4>
          <p class="text-gray-400 text-xs text-center mb-1.5" style="display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:0.7rem">${t.desc}</p>
          <div class="flex flex-wrap gap-1 justify-center">${effectParts.join('')}</div>
          ${t.special ? `<div class="text-re-gold text-xs text-center mt-1" style="font-size:0.65rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">✨ ${t.special}</div>` : ''}
        </div>
      `;
    }).join('');

    this.updateSelectionUI();
  },

  /** 点击切换选中/取消 */
  toggle(index) {
    const t = this.drawnTalents[index];
    const idx = this.selectedIndices.indexOf(index);

    if (idx >= 0) {
      // 已选中 -> 取消
      this.selectedIndices.splice(idx, 1);
    } else {
      // 未选中 -> 检查是否可选
      if (this.selectedIndices.length >= 3) {
        this.flashMessage('最多只能选择 3 个天赋', 'warn');
        return;
      }
      if (this.hasConflictWithSelected(t.id)) {
        const conflictNames = this.selectedIndices
          .filter(i => this.isConflict(this.drawnTalents[i].id, t.id))
          .map(i => this.drawnTalents[i].name);
        this.flashMessage(`「${t.name}」与「${conflictNames.join('」「')}」冲突，无法同时选择`, 'error');
        // 抖动效果
        const card = document.getElementById('talentCard_' + index);
        if (card) { card.style.animation = 'none'; card.offsetHeight; card.style.animation = 'shake 0.4s ease-in-out'; }
        return;
      }
      this.selectedIndices.push(index);
    }

    this.updateSelectionUI();
  },

  /** 更新选中状态UI */
  updateSelectionUI() {
    // 更新卡片高亮
    this.drawnTalents.forEach((t, i) => {
      const card = document.getElementById('talentCard_' + i);
      if (!card) return;
      if (this.selectedIndices.includes(i)) {
        card.classList.add('selected');
      } else {
        card.classList.remove('selected');
        // 检查是否与已选冲突（灰色标记）
        if (this.selectedIndices.length > 0 && this.hasConflictWithSelected(t.id)) {
          card.style.opacity = '0.35';
          card.style.pointerEvents = 'none';
        } else {
          card.style.opacity = '';
          card.style.pointerEvents = '';
        }
      }
    });

    // 更新详情区
    const detail = document.getElementById('talentDetail');
    const btn = document.getElementById('btnConfirmTalent');

    if (this.selectedIndices.length === 0) {
      detail.classList.add('hidden');
      btn.disabled = true;
      btn.classList.add('opacity-50', 'cursor-not-allowed');
      btn.textContent = `✅ 确认选择 (0/3)`;
      return;
    }

    detail.classList.remove('hidden');
    const selected = this.selectedIndices.map(i => this.drawnTalents[i]);

    // 合计属性
    const totalEffects = {};
    selected.forEach(t => {
      for (const [attr, val] of Object.entries(t.effects)) {
        if (val !== 0) totalEffects[attr] = (totalEffects[attr] || 0) + val;
      }
    });

    let html = `<div class="mb-2"><span class="text-re-gold font-bold">已选 ${selected.length}/3 个天赋</span></div>`;
    selected.forEach(t => {
      const g = TALENT_GRADE[t.grade];
      html += `<div class="flex items-center gap-2 mb-1"><span class="grade-tag ${g.tagClass}" style="font-size:0.6rem">${g.name}</span><span class="font-bold text-sm" style="color:${g.color}">${t.name}</span></div>`;
    });

    html += '<div class="magic-divider"></div><div class="text-sm"><span class="text-gray-400">属性合计：</span> ';
    const attrParts = [];
    for (const [attr, val] of Object.entries(totalEffects)) {
      if (val !== 0) {
        const sign = val > 0 ? '+' : '';
        const color = val > 0 ? 'text-re-green' : 'text-re-red';
        attrParts.push(`<span class="${color}">${ATTR_DEFS[attr]?.icon||''} ${attr}${sign}${val}</span>`);
      }
    }
    html += attrParts.join('  ') + '</div>';

    // 特殊效果
    const specials = selected.filter(t => t.special);
    if (specials.length > 0) {
      html += '<div class="magic-divider"></div>';
      specials.forEach(t => {
        html += `<div class="text-re-gold text-xs mb-0.5">✨ ${t.name}：${t.special}</div>`;
      });
    }

    detail.innerHTML = html;

    // 按钮状态
    if (selected.length >= 1) {
      btn.disabled = false;
      btn.classList.remove('opacity-50', 'cursor-not-allowed');
      btn.textContent = `✅ 确认选择 (${selected.length}/3)`;
    }
  },

  /** 消息提示 */
  flashMessage(msg, type) {
    let el = document.getElementById('talentFlashMsg');
    if (!el) {
      el = document.createElement('div');
      el.id = 'talentFlashMsg';
      el.style.cssText = 'position:fixed;top:20px;left:50%;transform:translateX(-50%);z-index:9999;padding:10px 20px;border-radius:10px;font-size:0.9rem;transition:opacity 0.4s;pointer-events:none;';
      document.body.appendChild(el);
    }
    const colors = { warn:'background:rgba(255,145,0,0.9);color:#fff', error:'background:rgba(255,23,68,0.9);color:#fff', ok:'background:rgba(0,230,118,0.9);color:#fff' };
    el.style.cssText += (colors[type] || colors.warn);
    el.textContent = msg;
    el.style.opacity = '1';
    clearTimeout(el._timer);
    el._timer = setTimeout(() => { el.style.opacity = '0'; }, 2500);
  },

  /** 确认选中的天赋 */
  confirm() {
    if (this.selectedIndices.length < 1) return;
    this.confirmedTalents = this.selectedIndices.map(i => this.drawnTalents[i]);
    // 兼容旧代码：设第一个为主天赋
    this.currentTalent = this.confirmedTalents[0];

    // 应用所有选中天赋的效果
    GameState.current.talent = this.confirmedTalents[0]; // 兼容
    this.confirmedTalents.forEach(t => {
      for (const [attr, val] of Object.entries(t.effects)) {
        GameState.modifyAttr(attr, val);
      }
      if (t.tags) t.tags.forEach(tag => GameState.addTag(tag));
    });

    AttributeSystem.show();
  },

  /** 重新抽取 */
  redraw() {
    this.currentTalent = null;
    this.confirmedTalents = [];
    this.drawnTalents = [];
    this.selectedIndices = [];
    document.getElementById('talentDrawArea').classList.remove('hidden');
    document.getElementById('talentResult').classList.add('hidden');
  },
};
