// ============================================================
//  事件引擎
// ============================================================

const EventEngine = {
  /** 推进人生（核心游戏循环） */
  advance() {
    const gs = GameState.current;

    // 年龄增长
    gs.round++;
    const ageIncrease = Math.floor(Math.random() * 3) + 1; // 每回合1-3岁
    gs.age += ageIncrease;
    gs.totalAge = gs.age;

    // 更新阶段
    gs.stage = AGE_STAGES.find(s => gs.age >= s.ageRange[0] && gs.age <= s.ageRange[1])
               || AGE_STAGES[AGE_STAGES.length - 1];

    // 中年后属性缓慢下降
    if (gs.age >= 31) {
      GameState.modifyAttr('体能', -1);
      GameState.modifyAttr('灵力', -1);
    }

    // 晚年自然死亡概率
    if (gs.age >= 50) {
      const naturalDeathChance = (gs.age - 45) * 3; // 50岁=15%, 55岁=30%, ...
      if (Math.random() * 100 < naturalDeathChance) {
        this.triggerDeath('衰老', '你的身体终于到了极限。岁月不饶人。', true);
        return;
      }
    }

    // 选择事件
    const event = this.pickEvent(gs);
    if (event) {
      gs.eventCount++;
      this.showEvent(event);
    } else {
      // 没有匹配事件，显示通用推进
      this.showGenericAdvance(ageIncrease);
    }

    // 更新UI
    this.updateSimUI();
  },

  /** 根据条件选择事件 */
  pickEvent(gs) {
    const stage = gs.stage ? gs.stage.id : 'infant';

    // 按优先级：死亡事件 > 剧情事件 > 搞笑事件 > 日常事件
    const deathEvents = EVENTS.filter(e =>
      e.type === 'death' && this.checkCondition(e, gs, stage));
    if (deathEvents.length > 0 && Math.random() < 0.6) {
      return deathEvents[Math.floor(Math.random() * deathEvents.length)];
    }

    const storyEvents = EVENTS.filter(e =>
      e.type === 'story' && this.checkCondition(e, gs, stage));
    if (storyEvents.length > 0 && Math.random() < 0.3) {
      return storyEvents[Math.floor(Math.random() * storyEvents.length)];
    }

    const funnyEvents = EVENTS.filter(e =>
      e.type === 'funny' && this.checkCondition(e, gs, stage));
    if (funnyEvents.length > 0 && Math.random() < 0.1) {
      return funnyEvents[Math.floor(Math.random() * funnyEvents.length)];
    }

    const dailyEvents = EVENTS.filter(e =>
      e.type === 'daily' && this.checkCondition(e, gs, stage));
    if (dailyEvents.length > 0) {
      return dailyEvents[Math.floor(Math.random() * dailyEvents.length)];
    }

    return null;
  },

  /** 检查事件触发条件 */
  checkCondition(event, gs, stage) {
    const cond = event.condition || {};

    // 阶段匹配
    if (event.stage && event.stage !== stage) return false;

    // 属性条件
    for (const [key, val] of Object.entries(cond)) {
      if (key.endsWith('_min')) {
        const attr = key.replace('_min', '');
        if ((gs.attrs[attr] || 0) < val) return false;
      } else if (key.endsWith('_max')) {
        const attr = key.replace('_max', '');
        if ((gs.attrs[attr] || 0) > val) return false;
      } else if (key === 'tag') {
        if (!gs.tags.includes(val)) return false;
      }
    }

    return true;
  },

  /** 临时存储当前事件 */
  _currentEvent: null,
  _choosing: false, // 防止重复点击

  /** 初始化（预留） */
  init() {},

  /** 显示事件 */
  showEvent(event) {
    this._currentEvent = event;
    this._choosing = false;
    const area = document.getElementById('eventArea');
    const choicesEl = document.getElementById('eventChoices');

    const typeLabels = { daily:'📖 日常', story:'⚔️ 剧情', death:'💀 死亡', funny:'🎭 奇葩' };
    const typeColors = { daily:'text-re-blue', story:'text-re-purple-light', death:'text-re-red', funny:'text-re-orange' };

    area.innerHTML = `
      <div class="mb-2">
        <span class="${typeColors[event.type] || 'text-gray-400'} text-sm font-bold">${typeLabels[event.type] || '事件'}</span>
        <span class="text-gray-500 text-xs ml-2">${event.name}</span>
      </div>
      <p class="text-gray-200 leading-relaxed">${event.text}</p>
    `;

    choicesEl.innerHTML = '';
    event.choices.forEach((c, i) => {
      const div = document.createElement('div');
      div.className = 'event-choice';
      let effectPreview = '';
      if (c.effects) {
        const parts = [];
        for (const [attr, val] of Object.entries(c.effects)) {
          if (val !== 0) {
            const sign = val > 0 ? '+' : '';
            const color = val > 0 ? 'text-re-green' : 'text-re-red';
            parts.push(`<span class="${color} text-xs">${attr}${sign}${val}</span>`);
          }
        }
        if (parts.length > 0) effectPreview = `<div class="flex flex-wrap gap-2 mt-1">${parts.join('')}</div>`;
      }
      const hint = c.hint ? `<div class="text-gray-500 text-xs mt-1 italic">💡 ${c.hint}</div>` : '';
      div.innerHTML = `<div class="font-bold text-sm">${c.text}</div>${effectPreview}${hint}`;
      const idx = i;
      div.addEventListener('click', function(e) { EventEngine.choose(idx); });
      choicesEl.appendChild(div);
    });

    document.getElementById('btnAdvance').disabled = true;
    document.getElementById('btnAdvance').classList.add('opacity-50');
  },

  /** 选择选项 */
  choose(index) {
    if (this._choosing) return;
    this._choosing = true;

    const event = this._currentEvent;
    if (!event || !event.choices || index < 0 || index >= event.choices.length) {
      this._choosing = false; return;
    }

    const choice = event.choices[index];
    const area = document.getElementById('eventArea');
    const choicesEl = document.getElementById('eventChoices');

    // 应用属性效果
    if (choice.effects) {
      for (const [attr, val] of Object.entries(choice.effects)) {
        if (val !== 0) GameState.modifyAttr(attr, val);
      }
    }
    if (choice.tag) GameState.addTag(choice.tag);
    if (choice.achievement && !GameState.current.achievement.includes(choice.achievement)) {
      GameState.current.achievement.push(choice.achievement);
    }

    // 禁用所有选项点击
    const allChoices = choicesEl.querySelectorAll('.event-choice');
    allChoices.forEach((el, i) => {
      el.style.pointerEvents = 'none';
      if (i === index) el.classList.add('selected');
      else el.style.opacity = '0.3';
    });

    // 追加结果
    const resultP = document.createElement('p');
    resultP.className = 'text-re-green text-sm animate-fade-in mt-3';
    resultP.textContent = '✅ ' + choice.result;
    area.appendChild(resultP);

    if (choice.isDeath) {
      setTimeout(() => { this.triggerDeath(choice.deathReason, choice.result, choice.isNatural); }, 1000);
      return;
    }

    // 启用推进按钮
    document.getElementById('btnAdvance').disabled = false;
    document.getElementById('btnAdvance').classList.remove('opacity-50');

    // 刷新顶部属性栏
    this.updateSimUI();
  },

  /** 显示通用推进 */
  showGenericAdvance(ageIncrease) {
    this._choosing = false;
    const area = document.getElementById('eventArea');
    const gs = GameState.current;
    const stage = gs.stage;

    area.innerHTML = `
      <div class="text-center">
        <div class="text-3xl mb-2">${stage ? stage.icon : '📖'}</div>
        <p class="text-gray-300">你又度过了${ageIncrease}年的时光。</p>
        <p class="text-gray-500 text-sm mt-1">${stage ? stage.desc : ''}</p>
      </div>
    `;

    document.getElementById('eventChoices').innerHTML = '';
  },

  /** 触发死亡 */
  triggerDeath(reason, detail, isNatural = false) {
    const gs = GameState.current;
    gs.isDead = true;
    gs.deathReason = reason;
    gs.isNaturalDeath = isNatural;
    gs.totalAge = gs.age;

    // 死亡闪屏
    const overlay = document.getElementById('deathOverlay');
    overlay.classList.add('flash');
    setTimeout(() => overlay.classList.remove('flash'), 1000);

    // 更新存档
    const save = SaveManager.load();
    save.deathCount++;
    SaveManager.save(save);

    // 跳转死亡页
    setTimeout(() => {
      DeathSystem.show(reason, detail, isNatural);
    }, 1200);
  },

  /** 更新模拟页UI */
  updateSimUI() {
    const gs = GameState.current;
    if (!gs) return;

    // 年龄和阶段
    const simAge = document.getElementById('simAge');
    const simStage = document.getElementById('simStage');
    const simRound = document.getElementById('simRound');
    if (simAge) simAge.textContent = gs.age + '岁';
    if (simStage) simStage.textContent = gs.stage ? gs.stage.name : '未知';
    if (simRound) simRound.textContent = '第 ' + gs.round + ' 回合';

    // 阶段进度条
    if (gs.stage) {
      const [min, max] = gs.stage.ageRange;
      const pct = ((gs.age - min) / (max - min + 1)) * 100;
      const bar = document.getElementById('simProgress');
      if (bar) bar.style.width = Math.min(100, pct) + '%';
    }

    // 五维缩略
    const attrsHtml = Object.entries(ATTR_DEFS).map(([attr, def]) => {
      const val = gs.attrs[attr] || 0;
      const pct = Math.min(100, val);
      const color = def.isInverse
        ? (val < 30 ? '#00E676' : val < 60 ? '#FF9100' : '#FF1744')
        : (val >= 60 ? '#00E676' : val >= 30 ? '#FF9100' : '#FF1744');
      return `
        <div class="text-center cursor-help" data-tooltip="${attr}">
          <div class="text-xs">${def.icon}</div>
          <div class="text-xs font-bold" style="color:${color}">${val}</div>
          <div class="attr-bar mt-1" style="height:4px;">
            <div class="attr-bar-fill" style="width:${pct}%; background:${def.color};"></div>
          </div>
        </div>
      `;
    }).join('');
    const simAttrs = document.getElementById('simAttrs');
    if (simAttrs) simAttrs.innerHTML = attrsHtml;
  },
};
