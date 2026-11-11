// ============================================================
//  游戏状态管理
// ============================================================

/** 全局游戏状态 */
const GameState = {
  // 当前游戏数据（每局）
  current: null,

  /** 初始化新游戏 */
  init() {
    this.current = {
      talent: null,          // 当前天赋
      attrs: {               // 五维属性
        灵力: 0, 体能: 0, 心智: 0, 名望: 0, 厄运值: 0
      },
      age: 0,                // 当前年龄
      stage: null,           // 当前阶段
      round: 0,              // 回合数
      tags: [],              // 标签（天赋标签+事件标签）
      eventCount: 0,         // 事件计数
      isDead: false,         // 是否死亡
      deathReason: '',       // 死因
      returnCount: 0,        // 本轮死亡回归使用次数
      isNaturalDeath: false, // 是否自然死亡
      totalAge: 0,           // 终结时的年龄
      achievement: [],       // 成就
    };
  },

  /** 添加标签 */
  addTag(tag) {
    if (tag && !this.current.tags.includes(tag)) {
      this.current.tags.push(tag);
    }
  },

  /** 检查标签 */
  hasTag(tag) {
    return this.current.tags.includes(tag);
  },

  /** 修改属性（始终通过GameState调用，避免this指向问题） */
  modifyAttr(name, value) {
    if (this.current && this.current.attrs && this.current.attrs[name] !== undefined) {
      this.current.attrs[name] = Math.max(0, Math.min(99, this.current.attrs[name] + value));
    }
  },
};
