// ============================================================
//  结局计算系统
// ============================================================

const EndingCalculator = {
  /** 计算结局 */
  calculate() {
    const gs = GameState.current;
    const state = {
      ...gs.attrs,
      totalAge: gs.totalAge,
      talent: gs.talent,
      tags: gs.tags,
      hasTag: GameState.hasTag.bind(GameState),
      isDead: gs.isDead,
      deathReason: gs.deathReason,
      returnCount: gs.returnCount,
      isNaturalDeath: gs.isNaturalDeath,
      eventCount: gs.eventCount,
      achievement: gs.achievement,
    };

    // 按优先级遍历结局列表，找到第一个匹配的
    for (const ending of ENDINGS) {
      try {
        if (ending.condition(state)) {
          return ending;
        }
      } catch(e) {
        // 条件函数错误时跳过
        continue;
      }
    }

    // 兜底结局
    if (gs.isDead) {
      return ENDINGS.find(e => e.id === 'e_default_death') || ENDINGS[ENDINGS.length - 1];
    }
    return ENDINGS.find(e => e.id === 'e_default_mid') || ENDINGS[ENDINGS.length - 1];
  },
};
