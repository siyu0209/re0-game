// ============================================================
//  存档管理器
// ============================================================

const SaveManager = {
  KEY: 're0_game_save',

  /** 读取存档 */
  load() {
    try {
      const data = localStorage.getItem(this.KEY);
      return data ? JSON.parse(data) : this.getDefault();
    } catch {
      return this.getDefault();
    }
  },

  /** 保存存档 */
  save(data) {
    try {
      localStorage.setItem(this.KEY, JSON.stringify(data));
    } catch(e) {
      console.warn('存档保存失败:', e);
    }
  },

  /** 默认存档 */
  getDefault() {
    return {
      playCount: 0,
      deathCount: 0,
      returnTotalCount: 0,
      unlockedEndings: [],
      achievements: [],
    };
  },

  /** 清除所有数据 */
  clear() {
    localStorage.removeItem(this.KEY);
  },
};
