// ============================================================
//  图鉴系统
// ============================================================

const CollectionSystem = {
  /** 渲染图鉴 */
  render() {
    const save = SaveManager.load();
    const unlocked = save.unlockedEndings || [];

    document.getElementById('collUnlocked').textContent = unlocked.length;
    document.getElementById('collTotal').textContent = ENDINGS.length;

    // 分类筛选
    const categories = ['全部', ...new Set(ENDINGS.map(e => e.category))];
    document.getElementById('collFilters').innerHTML = categories.map(cat => `
      <button class="btn-sub text-xs px-3 py-1 ${cat === '全部' ? 'border-re-purple-light' : ''}"
              onclick="CollectionSystem.filter('${cat}')">${cat}</button>
    `).join('');

    // 结局列表
    this.renderList(ENDINGS, unlocked);
  },

  /** 渲染结局列表 */
  renderList(endings, unlocked) {
    document.getElementById('collList').innerHTML = endings.map(ending => {
      const isUnlocked = unlocked.includes(ending.id);
      const gradeInfo = TALENT_GRADE[ending.grade] || { color: '#9E9E9E' };

      if (isUnlocked) {
        return `
          <div class="ending-card unlocked animate-fade-in">
            <div class="flex items-center gap-2 mb-2">
              <span style="color:${gradeInfo.color}" class="font-bold text-lg">${ending.name}</span>
              <span class="grade-tag ${gradeInfo.tagClass || 'grade-common'}">${ending.category}</span>
            </div>
            <p class="text-gray-300 text-sm mb-2">${ending.desc}</p>
            <p class="text-re-gold text-sm italic">"${ending.comment}"</p>
          </div>
        `;
      } else {
        return `
          <div class="ending-card locked">
            <div class="flex items-center gap-2 mb-2">
              <span class="text-gray-600 font-bold text-lg">❓ ???</span>
              <span class="grade-tag grade-common">${ending.category}</span>
            </div>
            <p class="text-gray-600 text-sm">未解锁 — 继续探索吧</p>
          </div>
        `;
      }
    }).join('');
  },

  /** 筛选 */
  filter(category) {
    const save = SaveManager.load();
    const unlocked = save.unlockedEndings || [];
    const filtered = category === '全部' ? ENDINGS : ENDINGS.filter(e => e.category === category);
    this.renderList(filtered, unlocked);
  },
};
