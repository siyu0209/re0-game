// ============================================================
//  数据层：事件系统（120+事件）
// ============================================================

/**
 * 事件类型：daily=日常, story=原作剧情, death=高危死亡, funny=搞笑奇葩
 * 每个事件包含：id, name, type, stage(触发阶段), condition(触发条件), text(事件描述),
 *   choices(选项数组，每个含text/result/effects)
 */
const EVENTS = [
  // ========== 日常成长事件 (40个) ==========

  // 襁褓期事件
  { id:'d_baby_1', name:'天赋觉醒', type:'daily', stage:'infant',
    condition:{}, text:'你出生的那一刻，空气中似乎涌动着微弱的玛那波动。你的天赋正在觉醒...',
    choices:[ {text:'静静地感受', effects:{灵力:3}, result:'你隐约感受到了空气中的魔力流动。'} ] },
  { id:'d_baby_2', name:'异色瞳孔', type:'daily', stage:'infant',
    condition:{}, text:'你的眼睛呈现出罕见的异色，引起了周围人的注意。',
    choices:[ {text:'无所谓', effects:{名望:2}, result:'有人说这是不祥之兆，也有人说这是天赋异禀的象征。'} ] },
  { id:'d_baby_3', name:'魔女的气息', type:'daily', stage:'infant',
    condition:{厄运值_min:20}, text:'深夜，你感受到了一股令人不安的气息。房间里的温度骤然下降。',
    choices:[ {text:'放声大哭', effects:{厄运值:5}, result:'你的哭声引来了父母，那股气息悄然消散。但你隐约感觉到，有什么东西在注视着你。'} ] },
  { id:'d_baby_4', name:'奇怪的梦', type:'daily', stage:'infant',
    condition:{}, text:'你做了一个奇怪的梦，梦见自己站在一片白色的空间里，面前有一个影子在微笑。',
    choices:[ {text:'继续睡觉', effects:{心智:2}, result:'梦中的影子消失了，但那种被注视的感觉久久不散。'} ] },
  { id:'d_baby_5', name:'玛那水晶碎片', type:'daily', stage:'infant',
    condition:{}, text:'你的父母发现你的摇篮里出现了一块微小的玛那水晶碎片。',
    choices:[ {text:'收好它', effects:{灵力:5}, result:'这块水晶似乎与你产生了共鸣，你感觉体内的玛那活跃了一些。'} ] },

  // 幼童期事件
  { id:'d_child1_1', name:'捡到玛那水晶', type:'daily', stage:'toddler',
    condition:{}, text:'你在森林边缘玩耍时，捡到了一块散发着微光的玛那水晶。',
    choices:[ {text:'开心地收好', effects:{灵力:5}, result:'你感觉到一股温暖的力量流入体内。'} ] },
  { id:'d_child1_2', name:'帮助迷路老人', type:'daily', stage:'toddler',
    condition:{}, text:'你帮助了一位迷路的老人找到了回家的路。老人感激地摸了摸你的头。',
    choices:[ {text:'微笑告别', effects:{名望:3, 心智:2}, result:'老人在背后喃喃自语："这孩子...眼神很特别..."'} ] },
  { id:'d_child1_3', name:'树上摔落', type:'daily', stage:'toddler',
    condition:{}, text:'你爬树掏鸟窝时不小心摔了下来，屁股着地。',
    choices:[ {text:'拍拍灰站起来', effects:{体能:2}, result:'虽然摔得很疼，但你的身体变得更结实了。'} ] },
  { id:'d_child1_4', name:'遇见小魔兽', type:'daily', stage:'toddler',
    condition:{}, text:'你在田野里遇见了一只受伤的小魔兽，它用警惕的眼神看着你。',
    choices:[
      {text:'慢慢靠近喂食', effects:{灵力:3, 体能:2}, result:'小魔兽吃掉了你给的食物，对你低下了头。'},
      {text:'远远观察', effects:{心智:2}, result:'你决定不冒险，远远观察后离开了。'}
    ] },
  { id:'d_child1_5', name:'第一次感受玛那', type:'daily', stage:'toddler',
    condition:{灵力_min:10}, text:'你第一次清晰地感受到了空气中流动的玛那。它们像看不见的河流，在你身边缓缓流淌。',
    choices:[ {text:'伸手去触碰', effects:{灵力:8}, result:'玛那回应了你的触碰，你的灵力得到了显著提升！'} ] },
  { id:'d_child1_6', name:'被同龄人欺负', type:'daily', stage:'toddler',
    condition:{}, text:'几个比你大的孩子欺负你，抢走了你的玩具。',
    choices:[
      {text:'勇敢反抗', effects:{体能:3, 心智:2}, result:'虽然挨了揍，但你没有退缩。孩子们觉得你不好欺负，以后不再找你麻烦了。'},
      {text:'默默忍受', effects:{心智:-2}, result:'你忍下了这口气，但心里留下了阴影。'}
    ] },
  { id:'d_child1_7', name:'雨中的彩虹', type:'daily', stage:'toddler',
    condition:{}, text:'一场大雨过后，天空出现了绚丽的彩虹。你听到了彩虹中隐约传来的歌声。',
    choices:[ {text:'静静地欣赏', effects:{心智:3}, result:'那歌声让你的心灵得到了洗涤，你感觉精神力提升了一些。'} ] },

  // 孩童期事件
  { id:'d_kid_1', name:'村中老师教学', type:'daily', stage:'child',
    condition:{}, text:'村里的老师开始教你读书写字。你学得很快。',
    choices:[ {text:'认真学习', effects:{心智:5, 名望:2}, result:'老师夸你聪明好学，在村里小有名气。'} ] },
  { id:'d_kid_2', name:'发现魔法书残页', type:'daily', stage:'child',
    condition:{灵力_min:20}, text:'你在废弃的仓库里发现了一本破旧魔法书的残页，上面记载着一个基础魔法阵。',
    choices:[
      {text:'尝试画魔法阵', effects:{灵力:10, 心智:-3}, result:'你成功画出了魔法阵，但魔法失控差点伤到自己。'},
      {text:'先仔细研究', effects:{灵力:5, 心智:5}, result:'你认真研究了魔法阵的原理，虽然没施展成功，但收获了知识。'}
    ] },
  { id:'d_kid_3', name:'小魔兽袭击', type:'daily', stage:'child',
    condition:{}, text:'一群小型魔兽袭击了村庄边缘！村民们惊慌失措。',
    choices:[
      {text:'帮忙驱赶魔兽', effects:{体能:5, 名望:5, 心智:3}, result:'你和村民们一起赶走了魔兽。虽然受了点小伤，但赢得了村民的尊敬。'},
      {text:'躲起来', effects:{心智:-3}, result:'你躲在地窖里度过了惊魂一刻。'}
    ] },
  { id:'d_kid_4', name:'拜师学习', type:'daily', stage:'child',
    condition:{}, text:'一位流浪的武者路过村庄，愿意教孩子们基础格斗。',
    choices:[ {text:'认真学习', effects:{体能:8}, result:'你学到了基础的格斗技巧，身体变得更灵活了。'} ] },
  { id:'d_kid_5', name:'森林深处', type:'daily', stage:'child',
    condition:{体能_min:25}, text:'你深入了村庄附近的森林，发现了一个隐藏的瀑布。',
    choices:[
      {text:'在瀑布下冥想', effects:{灵力:8, 心智:3}, result:'瀑布的水流声让你进入了深度冥想，你感受到了大自然中的玛那流动。'},
      {text:'探查周围', effects:{体能:3, 名望:2}, result:'你在附近发现了一些稀有草药，带回村庄卖了个好价钱。'}
    ] },
  { id:'d_kid_6', name:'参加村落祭典', type:'daily', stage:'child',
    condition:{}, text:'一年一度的村落祭典开始了，你在各种比赛中表现不错。',
    choices:[ {text:'享受节日', effects:{名望:5, 心智:3}, result:'你在祭典上交到了不少朋友，心情愉快。'} ] },
  { id:'d_kid_7', name:'第一次赚钱', type:'daily', stage:'child',
    condition:{}, text:'你帮邻居家干了一整天的活，拿到了人生中第一笔报酬。',
    choices:[ {text:'存起来', effects:{名望:2}, result:'你学会了储蓄的重要性。'} ] },
  { id:'d_kid_8', name:'差点溺水', type:'daily', stage:'child',
    condition:{}, text:'你在河边玩耍时差点溺水，幸好被路过的大人救起。',
    choices:[ {text:'心有余悸', effects:{心智:5}, result:'这次经历让你深刻认识到了生命的脆弱。'} ] },

  // 少年期事件
  { id:'d_teen_1', name:'外出历练', type:'daily', stage:'youth',
    condition:{}, text:'你离开了生活多年的村庄，踏上了外出历练的旅途。',
    choices:[ {text:'坚定前行', effects:{体能:3, 心智:5}, result:'外面的世界比你想象的更加广阔，也更加危险。'} ] },
  { id:'d_teen_2', name:'商队护卫', type:'daily', stage:'youth',
    condition:{体能_min:30}, text:'你加入了一支商队担任护卫，一路上见识了不少风景。',
    choices:[ {text:'认真护卫', effects:{体能:5, 名望:5}, result:'商队管事对你的表现很满意，多给了你一些报酬。'} ] },
  { id:'d_teen_3', name:'街头卖艺', type:'daily', stage:'youth',
    condition:{}, text:'你身上的钱快花光了，只好在街头卖艺赚钱。',
    choices:[
      {text:'表演武术', effects:{体能:3, 名望:5}, result:'你的武术表演吸引了不少观众。'},
      {text:'讲故事', effects:{心智:3, 名望:5}, result:'你讲的故事引人入胜，赚到了不少打赏。'}
    ] },
  { id:'d_teen_4', name:'遭遇小偷', type:'daily', stage:'youth',
    condition:{}, text:'一个小偷偷走了你的钱包！',
    choices:[
      {text:'追赶小偷', effects:{体能:5, 名望:3}, result:'你追上了小偷，要回了钱包，路人为你鼓掌。'},
      {text:'算了', effects:{}, result:'你损失了一些钱财，但避免了可能的危险。'}
    ] },
  { id:'d_teen_5', name:'遇见吟游诗人', type:'daily', stage:'youth',
    condition:{}, text:'一位吟游诗人给你讲述了露格尼卡王国的历史和英雄传说。',
    choices:[ {text:'仔细聆听', effects:{心智:8, 名望:2}, result:'你对这个世界有了更深的了解，心智得到提升。'} ] },
  { id:'d_teen_6', name:'魔兽试炼', type:'daily', stage:'youth',
    condition:{体能_min:35}, text:'你遇到了一只中型魔兽，它挡住了你的去路。',
    choices:[
      {text:'与之战斗', effects:{体能:10, 心智:5}, result:'经过一番苦战，你击败了魔兽，实战经验大增！'},
      {text:'绕道而行', effects:{心智:3}, result:'你明智地避开了危险。'}
    ] },
  { id:'d_teen_7', name:'参观魔法学院', type:'daily', stage:'youth',
    condition:{灵力_min:30}, text:'你路过一座魔法学院，驻足观看学生们的魔法练习。',
    choices:[ {text:'尝试入学测试', effects:{灵力:10, 名望:5}, result:'你通过了入学测试！虽然因为经济原因没有正式入学，但获得了旁听的机会。'} ] },
  { id:'d_teen_8', name:'夜间修炼', type:'daily', stage:'youth',
    condition:{灵力_min:20}, text:'你发现夜晚的玛那比白天更加活跃，于是开始了夜间修炼。',
    choices:[ {text:'坚持修炼', effects:{灵力:8, 体能:-2}, result:'你的灵力得到了提升，但睡眠不足影响了体力。'} ] },

  // 青年前期事件
  { id:'d_young1_1', name:'加入佣兵团', type:'daily', stage:'young1',
    condition:{体能_min:40}, text:'一个佣兵团看中了你的实力，邀请你加入。',
    choices:[
      {text:'加入', effects:{体能:8, 名望:10, 心智:5}, result:'你成为了佣兵团的一员，开始了刀口舔血的日子。'},
      {text:'拒绝', effects:{}, result:'你决定继续独行。'}
    ] },
  { id:'d_young1_2', name:'学习高级魔法', type:'daily', stage:'young1',
    condition:{灵力_min:50}, text:'一位隐居的魔法使愿意教你高阶魔法。',
    choices:[ {text:'虚心学习', effects:{灵力:15, 心智:5}, result:'你学会了高阶魔法，实力大增！'} ] },
  { id:'d_young1_3', name:'贵族宴会', type:'daily', stage:'young1',
    condition:{名望_min:40}, text:'你被邀请参加了一场贵族宴会上，上流社会的大门向你敞开。',
    choices:[
      {text:'积极社交', effects:{名望:10, 心智:3}, result:'你结识了不少权贵人物。'},
      {text:'观察形势', effects:{心智:8}, result:'你在宴会上看到了贵族之间的勾心斗角。'}
    ] },
  { id:'d_young1_4', name:'训练突破', type:'daily', stage:'young1',
    condition:{体能_min:45}, text:'你在一次极限训练中突破了自己的极限！',
    choices:[ {text:'继续突破', effects:{体能:12}, result:'你的体能获得了质的飞跃！'} ] },
  { id:'d_young1_5', name:'精神试炼', type:'daily', stage:'young1',
    condition:{心智_min:40}, text:'你进入了一处精神试炼之地，面对内心的恐惧。',
    choices:[ {text:'直面恐惧', effects:{心智:15}, result:'你战胜了内心的恐惧，精神力大幅提升！'} ] },

  // 青年后期事件
  { id:'d_young2_1', name:'战争前夕', type:'daily', stage:'young2',
    condition:{}, text:'王国边境传来战报，魔兽大举入侵。王国开始征兵。',
    choices:[
      {text:'应征入伍', effects:{体能:10, 名望:15, 心智:5}, result:'你加入了王国军，准备迎接大战。'},
      {text:'观望', effects:{}, result:'你选择留在后方，静观其变。'}
    ] },
  { id:'d_young2_2', name:'战场洗礼', type:'daily', stage:'young2',
    condition:{体能_min:50}, text:'你经历了一场激烈的战斗，从死人堆里爬了出来。',
    choices:[ {text:'咬牙坚持', effects:{体能:8, 心智:10, 名望:10}, result:'你活了下来，但再也回不到从前了。战争改变了你。'} ] },
  { id:'d_young2_3', name:'建立据点', type:'daily', stage:'young2',
    condition:{名望_min:50}, text:'你决定建立自己的据点，收留战争中的难民。',
    choices:[ {text:'全力经营', effects:{名望:15, 心智:5}, result:'你的据点逐渐壮大，成为了附近地区的希望。'} ] },

  // 中年期事件
  { id:'d_mid_1', name:'传授经验', type:'daily', stage:'middle',
    condition:{}, text:'年轻人们向你请教人生经验。',
    choices:[ {text:'悉心教导', effects:{名望:10, 心智:5}, result:'你将自己的经验传授给了下一代。'} ] },
  { id:'d_mid_2', name:'身体下滑', type:'daily', stage:'middle',
    condition:{}, text:'你发现自己的身体不如从前了，精力开始衰退。',
    choices:[ {text:'坚持锻炼', effects:{体能:-3}, result:'虽然无法逆转衰老，但你减缓了衰退的速度。'} ] },
  { id:'d_mid_3', name:'回顾往事', type:'daily', stage:'middle',
    condition:{}, text:'你坐在夕阳下，回顾自己跌宕起伏的一生。',
    choices:[ {text:'感慨万千', effects:{心智:8}, result:'回忆让你更加珍惜当下。'} ] },

  // 晚年期事件
  { id:'d_old_1', name:'写回忆录', type:'daily', stage:'elder',
    condition:{}, text:'你决定写一本回忆录，记录自己的人生经历。',
    choices:[ {text:'认真写作', effects:{名望:10, 心智:5}, result:'你的回忆录在民间广为流传。'} ] },
  { id:'d_old_2', name:'安详的午后', type:'daily', stage:'elder',
    condition:{}, text:'一个宁静的午后，你坐在门前晒着太阳，看着孩子们嬉戏。',
    choices:[ {text:'享受当下', effects:{心智:5}, result:'这也许就是幸福的模样。'} ] },

  // ========== 原作剧情事件 (40个) ==========

  // 少年期剧情
  { id:'s_teen_1', name:'偶遇银发少女', type:'story', stage:'youth',
    condition:{名望_min:30}, text:'你在王都街头遇到了一位银发半精灵少女。她似乎在找什么东西，表情焦虑。你认出了她——那是参与王选的候选人之一，爱蜜莉雅。',
    choices:[
      {text:'上前帮助她', effects:{名望:10, 心智:5}, tag:'emilia', result:'爱蜜莉雅感激地向你道谢。你注意到她的半精灵特征——银色长发和紫色眼瞳。这是一段缘分的开始。'},
      {text:'假装没看见', effects:{}, result:'你从她身边走过，什么都没发生。'},
      {text:'试图偷窃她的徽章', effects:{名望:-20, 体能:-10, 厄运值:10}, result:'你伸出手的瞬间，一股寒气袭来——是帕克！你被冻伤了手，狼狈逃走。'}
    ] },
  { id:'s_teen_2', name:'遇见菲力克斯', type:'story', stage:'youth',
    condition:{名望_min:25}, text:'你在骑士团驻地附近遇到了猫耳骑士菲力克斯。他对你露出了意味深长的微笑。',
    choices:[
      {text:'友好打招呼', effects:{名望:5}, tag:'felix', result:'"喵~你是新来的吗？"菲力克斯用他独特的方式和你聊了几句。'},
      {text:'保持距离', effects:{}, result:'你礼貌地点了点头就离开了。'}
    ] },
  { id:'s_teen_3', name:'王选消息', type:'story', stage:'youth',
    condition:{名望_min:35}, text:'你听到了震动王国的消息——国王已经驾崩，龙历石上出现了预言，五位王选候选人即将展开角逐。',
    choices:[
      {text:'关注王选动态', effects:{名望:5, 心智:5}, result:'你开始密切关注王选的动向，为将来的选择做准备。'},
      {text:'与我何干', effects:{}, result:'你对政治不感兴趣，继续过自己的日子。'}
    ] },
  { id:'s_teen_4', name:'罗兹瓦尔宅邸传闻', type:'story', stage:'youth',
    condition:{}, text:'你听到了关于边境伯罗兹瓦尔宅邸的传闻——那里闹鬼，女仆们会杀人，还有人说那里藏着不可告人的秘密。',
    choices:[
      {text:'感兴趣，记下了', effects:{心智:3}, result:'你将这个传闻记在了心里。也许有一天你会亲自去验证。'},
      {text:'不感兴趣', effects:{}, result:'你觉得这只是无聊的谣言。'}
    ] },

  // 青年前期剧情
  { id:'s_young1_1', name:'罗兹瓦尔邀请', type:'story', stage:'young1',
    condition:{tag:'emilia'}, text:'罗兹瓦尔·L·梅札斯派人送来邀请函，请你到他的宅邸做客。信中暗示这与王选有关。',
    choices:[
      {text:'接受邀请', effects:{名望:15, 厄运值:15}, tag:'mansion', result:'你踏入了罗兹瓦尔宅邸的大门。华丽的建筑背后，隐藏着致命的轮回陷阱。你的厄运值大幅上升。'},
      {text:'婉言拒绝', effects:{}, result:'你礼貌地回绝了邀请，远离了那个是非之地。'}
    ] },
  { id:'s_young1_2', name:'宅邸的日常', type:'story', stage:'young1',
    condition:{tag:'mansion'}, text:'你在罗兹瓦尔宅邸住了下来。蕾姆和拉姆负责照料日常起居，但你总觉得蕾姆看你的眼神带着一丝警惕。',
    choices:[
      {text:'主动与蕾姆交好', effects:{名望:5, 心智:5}, result:'你努力与蕾姆建立信任关系。虽然进展缓慢，但她对你的敌意似乎减少了一些。'},
      {text:'保持正常', effects:{}, result:'你正常地生活，没有特别在意蕾姆的态度。'}
    ] },
  { id:'s_young1_3', name:'禁书库', type:'story', stage:'young1',
    condition:{tag:'mansion', 灵力_min:40}, text:'你误入了罗兹瓦尔宅邸的禁书库。一位娇小的绿发少女——碧翠丝正坐在书架间等你。',
    choices:[
      {text:'恭敬地请教', effects:{灵力:15, 心智:5}, result:'碧翠丝虽然嘴上说"真烦人"，但还是教了你一些魔法知识。'},
      {text:'赶紧离开', effects:{}, result:'碧翠丝把你传送了出去。你感觉到了强大魔力的余韵。'},
      {text:'想偷书', effects:{灵力:-10, 体能:-5, 厄运值:10}, result:'碧翠丝愤怒地把你弹飞了出去。你在墙上砸出了一个人形坑。'}
    ] },
  { id:'s_young1_4', name:'王选会议', type:'story', stage:'young1',
    condition:{名望_min:50}, text:'你获准旁观了一场王选会议。五位候选人各显神通——爱蜜莉雅、库珥修、安娜塔西亚、普莉希拉、菲鲁特。',
    choices:[
      {text:'支持爱蜜莉雅', effects:{名望:5}, tag:'emilia_support', result:'你表明了立场。虽然只是微不足道的支持，但爱蜜莉雅向你投来了感激的目光。'},
      {text:'支持库珥修', effects:{名望:5}, tag:'crusch_support', result:'你被库珥修的气魄所折服。'},
      {text:'保持中立', effects:{心智:5}, result:'你明智地保持了中立，观察各方势力的博弈。'}
    ] },
  { id:'s_young1_5', name:'与菜月昴相遇', type:'story', stage:'young1',
    condition:{}, text:'你在王都遇到了一个穿着奇怪的少年——菜月昴。他看起来和你一样，不属于这个世界。',
    choices:[
      {text:'与他交流', effects:{心智:10, 名望:5}, tag:'subaru', result:'你和昴聊了很久。你知道他也经历过死亡回归。你们之间有一种同病相怜的默契。'},
      {text:'觉得他很吵', effects:{}, result:'你避开了这个话痨少年。'}
    ] },
  { id:'s_young1_6', name:'白鲸情报', type:'story', stage:'young1',
    condition:{名望_min:40}, text:'你获得了关于三大魔兽之一"白鲸"的情报。据说它在梅札斯领附近出没。',
    choices:[
      {text:'收集更多情报', effects:{心智:10, 名望:5}, result:'你深入调查白鲸的情报，为将来的讨伐战做准备。'},
      {text:'远离', effects:{}, result:'你明智地选择了远离危险。'}
    ] },

  // 青年后期剧情
  { id:'s_young2_1', name:'白鲸讨伐战', type:'story', stage:'young2',
    condition:{体能_min:50, 名望_min:45}, text:'讨伐白鲸的大军已经集结。这是一场关乎王国命运的战斗。你决定参加吗？',
    choices:[
      {text:'加入讨伐军', effects:{体能:15, 名望:20, 心智:10, 厄运值:15}, tag:'white_whale', result:'你参加了白鲸讨伐战！在激烈的战斗中，你亲眼见证了白鲸的恐怖。最终，白鲸被成功讨伐！你功不可没。'},
      {text:'留在后方', effects:{}, result:'你选择留在后方，等待前线的消息。'}
    ] },
  { id:'s_young2_2', name:'魔女教袭击', type:'story', stage:'young2',
    condition:{厄运值_min:40}, text:'魔女教大罪司教率领教徒袭击了你所在的地区！到处是火焰和尖叫。',
    choices:[
      {text:'奋力抵抗', effects:{体能:-10, 心智:10, 名望:15, 厄运值:10}, result:'你拼死抵抗，保护了不少平民。但大罪司教的力量远超想象，你身负重伤。'},
      {text:'带领平民逃难', effects:{名望:10, 心智:5}, result:'你带领平民撤离了危险区域，成功保住了大部分人的性命。'}
    ] },
  { id:'s_young2_3', name:'圣域之谜', type:'story', stage:'young2',
    condition:{灵力_min:50, 心智_min:45}, text:'你找到了通往圣域的入口。圣域是一个被结界保护的神秘区域，里面住着亚人族的后裔。',
    choices:[
      {text:'进入圣域', effects:{灵力:15, 心智:10, 厄运值:10}, tag:'sanctuary', result:'你进入了圣域，面对试炼。这里隐藏着罗兹瓦尔家族的黑暗秘密。'},
      {text:'在外围探查', effects:{灵力:5}, result:'你在圣域外围探查了一番，收集到了一些有用的情报。'}
    ] },
  { id:'s_young2_4', name:'遇见剑圣', type:'story', stage:'young2',
    condition:{体能_min:60}, text:'你遇到了王国最强的剑士——剑圣莱因哈鲁特。他的存在本身就像是一把出鞘的利剑。',
    choices:[
      {text:'请求切磋', effects:{体能:15, 心智:10, 名望:10}, result:'虽然你完全不是对手，但莱因哈鲁特温和地指导了你几招。你受益匪浅。'},
      {text:'远远观摩', effects:{体能:5, 心智:5}, result:'你远远观看了剑圣的训练，领悟到了一些剑术的精髓。'}
    ] },
  { id:'s_young2_5', name:'库珥修的请求', type:'story', stage:'young2',
    condition:{名望_min:55, tag:'crusch_support'}, text:'库珥修亲自找到你，请求你协助完成一项秘密任务。',
    choices:[
      {text:'答应帮忙', effects:{名望:15, 心智:10, 体能:5}, tag:'crusch_mission', result:'你完成了库珥修交办的任务，赢得了她的信任。'},
      {text:'婉拒', effects:{}, result:'你礼貌地拒绝了。'}
    ] },
  { id:'s_young2_6', name:'强欲魔女的残影', type:'story', stage:'young2',
    condition:{厄运值_min:50}, text:'你在一个深夜突然感受到了一股强烈的注视。空气中弥漫着紫色的瘴气——强欲魔女艾姬多娜的残影出现了！',
    choices:[
      {text:'直面残影', effects:{灵力:15, 心智:15, 厄运值:15}, result:'残影问了你一个问题："你想要什么？"你的回答让残影微微一笑，然后消散了。你获得了禁忌的知识。'},
      {text:'全力逃跑', effects:{心智:-5, 厄运值:5}, result:'你拼命逃出了瘴气范围，但那股注视的感觉持续了数日才消散。'}
    ] },
  { id:'s_young2_7', name:'嫉妒魔女的低语', type:'story', stage:'young2',
    condition:{厄运值_min:70}, text:'深夜，你听到了一个声音在耳畔低语："来吧...到我身边来..."那是嫉妒魔女莎缇拉的声音。你的身体开始不自主地颤抖。',
    choices:[
      {text:'用意志力抵抗', effects:{心智:20, 厄运值:10}, result:'你拼尽全力抵抗住了诱惑。但你知道，她还会再来找你。'},
      {text:'无法抗拒', effects:{厄运值:20, 灵力:10}, result:'你被声音所迷惑，走近了那片紫色的雾气...当你回过神来时，已经过去了三天。你获得了力量，但代价未知。'}
    ] },

  // 中年期剧情
  { id:'s_mid_1', name:'王选决战', type:'story', stage:'middle',
    condition:{名望_min:60}, text:'王选进入了白热化阶段，五位候选人的支持者们爆发了激烈的冲突。',
    choices:[
      {text:'积极参与', effects:{名望:15, 心智:10}, result:'你在王选中发挥了重要作用，成为了不可忽视的力量。'},
      {text:'静观其变', effects:{心智:5}, result:'你选择在旁观望，等待最佳时机。'}
    ] },
  { id:'s_mid_2', name:'传功授业', type:'story', stage:'middle',
    condition:{灵力_min:60}, text:'一位年轻的魔法学徒慕名而来，请求你传授魔法。',
    choices:[ {text:'倾囊相授', effects:{名望:10, 心智:10}, result:'你将自己的魔法知识传授给了下一代。看着年轻人成长，你感到无比欣慰。'} ] },
  { id:'s_mid_3', name:'旧友重逢', type:'story', stage:'middle',
    condition:{tag:'subaru'}, text:'你在王都意外重逢了菜月昴。他看起来老了很多，眼神中多了几分沧桑。"你也还活着啊。"他笑着说。',
    choices:[ {text:'与他把酒言欢', effects:{心智:15, 名望:5}, result:'你们聊了一整夜，分享各自的经历。有些东西，只有经历过轮回的人才能理解。'} ] },

  // 晚年期剧情
  { id:'s_old_1', name:'王者归来', type:'story', stage:'elder',
    condition:{名望_min:70}, text:'新王登基，你被邀请出席加冕典礼。回首半生，你在这个世界留下了不可磨灭的印记。',
    choices:[ {text:'欣然前往', effects:{名望:15, 心智:10}, result:'你在典礼上接受了新王的嘉奖。你的一生，终于有了一个完美的注脚。'} ] },
  { id:'s_old_2', name:'最后的剑', type:'story', stage:'elder',
    condition:{体能_min:60}, text:'你的身体已经不再年轻，但你决定在人生的最后阶段完成一件未了之事——铸造一把属于自己的剑。',
    choices:[ {text:'倾尽心血', effects:{名望:15, 心智:10}, result:'你铸成了一把传世之剑。剑身上刻着你一生的故事。'} ] },

  // ========== 高危死亡事件 (20个) ==========

  { id:'death_1', name:'白鲸吞噬', type:'death', stage:'young2',
    condition:{厄运值_min:60}, text:'迷雾突然笼罩了你所在的区域。你什么都看不见，然后——白鲸从迷雾中出现，巨大的嘴巴向你吞噬而来！',
    choices:[ {text:'无处可逃', effects:{}, result:'你被白鲸的迷雾吞噬，成为了白鲸的一部分。', isDeath:true, deathReason:'被白鲸的迷雾吞噬' } ] },
  { id:'death_2', name:'大罪司教袭击', type:'death', stage:'young1',
    condition:{厄运值_min:70}, text:'魔女教大罪司教出现在你面前。他的身上散发着令人窒息的瘴气。"哦？又一个有趣的灵魂。"',
    choices:[ {text:'无法抵抗', effects:{}, result:'大罪司教轻而易举地夺走了你的生命。', isDeath:true, deathReason:'被魔女教大罪司教杀死' } ] },
  { id:'death_3', name:'魔女凝视', type:'death', stage:'infant',
    condition:{厄运值_min:50, 心智_max:30}, text:'你感受到了来自深渊的注视。嫉妒魔女的目光穿透了时空，直接灼烧着你的灵魂。',
    choices:[ {text:'精神崩溃', effects:{}, result:'你被魔女的凝视击溃了精神，意识消散在无尽的黑暗中。', isDeath:true, deathReason:'被魔女的凝视击溃精神' } ] },
  { id:'death_4', name:'魔兽群袭', type:'death', stage:'child',
    condition:{厄运值_min:45, 体能_max:25}, text:'一群饥饿的魔兽包围了你！它们眼中闪烁着嗜血的光芒。',
    choices:[ {text:'无力抵抗', effects:{}, result:'你被魔兽群撕碎，成为了它们的食物。', isDeath:true, deathReason:'被魔兽群袭击致死' } ] },
  { id:'death_5', name:'瘴气侵蚀', type:'death', stage:'youth',
    condition:{厄运值_min:55, 心智_max:35}, text:'你不知不觉走入了一片充满魔女瘴气的区域。紫色的迷雾开始侵蚀你的身体和灵魂。',
    choices:[ {text:'无法自拔', effects:{}, result:'瘴气彻底侵蚀了你的身体，你变成了一具行尸走肉。', isDeath:true, deathReason:'被魔女瘴气侵蚀致死' } ] },
  { id:'death_6', name:'暗杀', type:'death', stage:'young1',
    condition:{厄运值_min:60, 名望_min:40}, text:'一把匕首从暗处刺来！你完全来不及反应。有人不希望你活着。',
    choices:[ {text:'来不及反应', effects:{}, result:'匕首刺穿了你的心脏。你甚至不知道凶手是谁。', isDeath:true, deathReason:'被暗杀' } ] },
  { id:'death_7', name:'诅咒发作', type:'death', stage:'toddler',
    condition:{tag:'witch_curse'}, text:'你身上的魔女诅咒突然发作了！剧烈的疼痛席卷全身。',
    choices:[ {text:'无力抵抗', effects:{}, result:'诅咒彻底吞噬了你年幼的生命。', isDeath:true, deathReason:'魔女诅咒发作致死' } ] },
  { id:'death_8', name:'魔法失控', type:'death', stage:'child',
    condition:{灵力_min:40, 厄运值_min:40}, text:'你体内的玛那突然暴走！强大的魔力在你体内横冲直撞。',
    choices:[ {text:'无法控制', effects:{}, result:'魔法失控引发了大爆炸，你被自己的力量吞噬了。', isDeath:true, deathReason:'玛那暴走致死' } ] },
  { id:'death_9', name:'山崩', type:'death', stage:'youth',
    condition:{厄运值_min:50}, text:'你正在山路行走，突然脚下的大地开始颤抖。山崩了！',
    choices:[ {text:'来不及逃跑', effects:{}, result:'你被山石掩埋，永远留在了这座山里。', isDeath:true, deathReason:'山崩致死' } ] },
  { id:'death_10', name:'食物中毒', type:'death', stage:'toddler',
    condition:{厄运值_min:40, 体能_max:15}, text:'你误食了一种有毒的蘑菇。毒素迅速蔓延全身。',
    choices:[ {text:'无力回天', effects:{}, result:'毒素夺走了你年幼的生命。', isDeath:true, deathReason:'食物中毒致死' } ] },
  { id:'death_11', name:'洪水', type:'death', stage:'child',
    condition:{厄运值_min:45}, text:'暴雨导致河水暴涨，洪水冲向了你所在的村庄！',
    choices:[ {text:'被洪水冲走', effects:{}, result:'你被汹涌的洪水卷走，再也无法回来。', isDeath:true, deathReason:'被洪水冲走溺亡' } ] },
  { id:'death_12', name:'龙的吐息', type:'death', stage:'young2',
    condition:{厄运值_min:75}, text:'天空突然暗了下来。一头巨龙飞过你的头顶，灼热的龙息向你喷来！',
    choices:[ {text:'无法躲避', effects:{}, result:'龙息将你化为灰烬。', isDeath:true, deathReason:'被龙息化为灰烬' } ] },
  { id:'death_13', name:'大罪司教的诅咒', type:'death', stage:'young2',
    condition:{厄运值_min:65, 心智_max:50}, text:'怠惰大罪司教培提尔其乌斯的手指伸向了你。"这是爱啊！"',
    choices:[ {text:'被不可见之手抓住', effects:{}, result:'不可见之手捏碎了你的内脏。培提尔其乌斯笑着说："你感受到了爱吗？"', isDeath:true, deathReason:'被怠惰大罪司教杀死' } ] },
  { id:'death_14', name:'暴食吞噬', type:'death', stage:'young2',
    condition:{厄运值_min:70}, text:'暴食大罪司教出现在你面前。"你的存在，看起来很美味呢~"',
    choices:[ {text:'无法抵抗', effects:{}, result:'你的名字和存在被暴食大罪司教吞噬。没有人再记得你。', isDeath:true, deathReason:'被暴食大罪司教吞噬存在' } ] },
  { id:'death_15', name:'愤怒的业火', type:'death', stage:'young1',
    condition:{厄运值_min:65}, text:'愤怒大罪司教的怒火化作火焰，向你席卷而来。',
    choices:[ {text:'被火焰吞噬', effects:{}, result:'你在愤怒的业火中化为灰烬。', isDeath:true, deathReason:'被愤怒大罪司教的业火烧死' } ] },
  { id:'death_16', name:'嫉妒之手', type:'death', stage:'young1',
    condition:{厄运值_min:80}, text:'紫色的手从虚空中伸出，紧紧地缠住了你。嫉妒魔女莎缇拉的力量将你拖入了深渊。',
    choices:[ {text:'被拖入深渊', effects:{}, result:'你被嫉妒魔女拖入了禁书库的深处，永远无法回来。', isDeath:true, deathReason:'被嫉妒魔女拖入深渊' } ] },
  { id:'death_17', name:'强欲的代价', type:'death', stage:'young2',
    condition:{厄运值_min:60, 灵力_min:50}, text:'你试图学习禁忌魔法，但力量不够强大。禁忌魔法反噬了你。',
    choices:[ {text:'无法承受', effects:{}, result:'禁忌魔法的力量撕裂了你的灵魂。', isDeath:true, deathReason:'禁忌魔法反噬致死' } ] },
  { id:'death_18', name:'圣域崩溃', type:'death', stage:'young2',
    condition:{tag:'sanctuary', 厄运值_min:55}, text:'圣域的结界突然崩溃，被封印的力量失控了。你正处于崩溃的中心。',
    choices:[ {text:'被卷入其中', effects:{}, result:'你被圣域崩溃的力量撕成了碎片。', isDeath:true, deathReason:'圣域崩溃致死' } ] },
  { id:'death_19', name:'衰老', type:'death', stage:'elder',
    condition:{}, text:'你的身体终于到了极限。岁月不饶人，这一天终于来了。',
    choices:[ {text:'安详地闭上眼睛', effects:{}, result:'你在睡梦中安然离世，走完了这波澜壮阔的一生。', isDeath:true, deathReason:'自然衰老死亡', isNatural:true } ] },
  { id:'death_20', name:'命运锁定', type:'death', stage:'young2',
    condition:{厄运值_min:85}, text:'你感觉到命运之线紧紧缠住了你。无论你怎么挣扎，都无法逃脱。死神已经来到你的身边。',
    choices:[ {text:'无力反抗命运', effects:{}, result:'你被命运的力量碾碎。在死亡的瞬间，你似乎看到了无数条平行的世界线...', isDeath:true, deathReason:'被命运碾碎' } ] },

  // ========== 戏剧性搞笑事件 (20个) ==========

  { id:'f_1', name:'碰瓷骑士', type:'funny', stage:'youth',
    condition:{}, text:'你突发奇想，决定碰瓷一位路过的骑士。你假装被他撞倒，躺在地上大喊大叫。',
    choices:[ {text:'继续演戏', effects:{名望:-5, 体能:-3}, result:'骑士一脸无语地把你抓起来关了三天禁闭。你再也不敢碰瓷了。'} ] },
  { id:'f_2', name:'吐槽魔女', type:'funny', stage:'youth',
    condition:{}, text:'你在酒馆里喝多了，当众吐槽嫉妒魔女长得不如其他魔女好看。话音刚落，空气突然变冷了。',
    choices:[ {text:'赶紧改口', effects:{心智:-5, 厄运值:5}, result:'你被隔空凝视了整整三天，吓得不敢合眼。从此你再也不敢乱说话了。'} ] },
  { id:'f_3', name:'偷帕克的毛', type:'funny', stage:'youth',
    condition:{}, text:'你看到帕克毛茸茸的样子，忍不住伸手想薅它的毛。',
    choices:[ {text:'伸手去薅', effects:{体能:-5}, result:'帕克冻伤了你的手。"小孩子不可以这样做喵~"帕克笑眯眯地说。你的手肿了一个星期。'} ] },
  { id:'f_4', name:'魔法药水事故', type:'funny', stage:'child',
    condition:{灵力_min:15}, text:'你不小心喝下了一瓶来路不明的魔法药水。你感觉身体在发生变化...',
    choices:[ {text:'等待变化', effects:{}, result:'你变成了猫耳娘整整三天！虽然变回来了，但那三天的记忆让你永生难忘。获得成就：【魔法少女/少年体验卡】', achievement:'cat_ear' } ] },
  { id:'f_5', name:'挑衅大罪司教', type:'funny', stage:'young1',
    condition:{心智_min:30}, text:'你在路上遇到了怠惰大罪司教培提尔其乌斯。不知道哪来的勇气，你嘴硬地对他喊道："你这个疯子！"',
    choices:[ {text:'继续嘴硬', effects:{心智:10, 厄运值:15}, result:'培提尔其乌斯歪着头看了你一会儿，然后说："你的眼神里没有爱...太无聊了。"然后竟然走了！你嘴硬成功了，但厄运值暴涨。'} ] },
  { id:'f_6', name:'摆烂大师', type:'funny', stage:'young2',
    condition:{厄运值_min:30, 体能_max:40}, text:'所有人都在为即将到来的灾难做准备，而你选择了——摆烂。',
    choices:[ {text:'继续摆烂', effects:{灵力:5, 体能:5, 心智:5, 名望:5}, result:'令人震惊的是，所有的灾难都完美避开了你！你靠摆烂躲过了所有宿命灾难。获得称号：【摆烂大师】', achievement:'slacker' } ] },
  { id:'f_7', name:'误入女装店', type:'funny', stage:'youth',
    condition:{}, text:'你迷路了，误入了一家女装店。店员热情地向你推荐最新款。',
    choices:[ {text:'试穿看看', effects:{名望:3}, result:'你穿上女装后竟然意外地好看...路人都在看你。不知道该高兴还是难过。'} ] },
  { id:'f_8', name:'和魔兽吵架', type:'funny', stage:'child',
    condition:{}, text:'你遇到了一只看起来很凶的魔兽，但你不知为何和它大眼瞪小眼对峙了起来。',
    choices:[ {text:'继续瞪', effects:{心智:5}, result:'令人惊讶的是，魔兽先移开了目光！你竟然在和魔兽的对视中赢了！'} ] },
  { id:'f_9', name:'被雷劈', type:'funny', stage:'youth',
    condition:{厄运值_min:25}, text:'你走在路上，突然天空劈下一道闪电，正中你的头顶！',
    choices:[ {text:'???', effects:{灵力:5, 体能:-5}, result:'你居然没有死！而且被雷劈之后，你的玛那感知能力增强了。这就是因祸得福吗？'} ] },
  { id:'f_10', name:'发现隐藏宝箱', type:'funny', stage:'youth',
    condition:{}, text:'你在路边的草丛里发现了一个宝箱！上面写着"绝对不是陷阱"。',
    choices:[
      {text:'打开它', effects:{名望:10}, result:'宝箱里居然真的有金币！你发财了！'},
      {text:'觉得是陷阱', effects:{心智:3}, result:'你谨慎地离开了。后来听说有人打开了同样的宝箱，里面是炸弹。你庆幸自己的谨慎。'}
    ] },
  { id:'f_11', name:'跟拉姆拌嘴', type:'funny', stage:'young1',
    condition:{tag:'mansion'}, text:'你和拉姆拌嘴了。"你真是个无用之人。"拉姆冷冷地说。',
    choices:[ {text:'回嘴', effects:{心智:5}, result:'"彼此彼此。"你回了一句。拉姆愣了一下，然后嘴角微微上扬。你赢了这一回合。'} ] },
  { id:'f_12', name:'蕾姆的铁球', type:'funny', stage:'young1',
    condition:{tag:'mansion'}, text:'你无意中走进了蕾姆的房间，看到了角落里那个巨大的流星锤。蕾姆微笑着说："这个是用来教育不听话的人的哦~"',
    choices:[ {text:'赶紧道歉退出', effects:{心智:3}, result:'你以最快的速度退出了房间。蕾姆的微笑让你后背发凉。'} ] },
  { id:'f_13', name:'碧翠丝的恶作剧', type:'funny', stage:'young1',
    condition:{tag:'mansion'}, text:'碧翠丝把你传送到了宅邸的屋顶上。"哼，这是对你打扰贝蒂看书的惩罚。"',
    choices:[ {text:'在屋顶吹风', effects:{心智:3, 灵力:3}, result:'你在屋顶上看到了日落的美景。虽然下不来，但景色真的很美。'} ] },
  { id:'f_14', name:'误入魔女茶会', type:'funny', stage:'young2',
    condition:{厄运值_min:40}, text:'你不知不觉走进了一个诡异的空间。面前摆着茶具，七个空座位围绕着桌子。空气中弥漫着令人不安的甜香。',
    choices:[
      {text:'坐下喝茶', effects:{灵力:10, 心智:10, 厄运值:10}, result:'你端起茶杯喝了一口。味道...出乎意料地好。当你放下杯子时，已经回到了现实。你的嘴角还留着蛋糕的碎屑。'},
      {text:'赶紧离开', effects:{心智:5}, result:'你的直觉告诉你，坐下去就回不来了。你转身就跑。'}
    ] },
  { id:'f_15', name:'全民偶像', type:'funny', stage:'middle',
    condition:{名望_min:60}, text:'不知道怎么回事，你在这个世界成为了一个"网红"。走在路上会有人找你签名。',
    choices:[ {text:'享受被追捧', effects:{名望:10}, result:'你的人气越来越高，但随之而来的是各种奇怪的绯闻。'} ] },
  { id:'f_16', name:'比武招亲误会', type:'funny', stage:'young1',
    condition:{体能_min:35}, text:'你以为是普通的比武大会，兴冲冲地参加了。结果到了现场才发现——这是比武招亲！',
    choices:[
      {text:'硬着头皮打', effects:{名望:10, 体能:5}, result:'你一路打进了决赛。对方家长对你很满意...等等，你根本不知道对方是谁！'},
      {text:'赶紧弃权', effects:{}, result:'你红着脸逃离了现场。'}
    ] },
  { id:'f_17', name:'被小孩子崇拜', type:'funny', stage:'young2',
    condition:{名望_min:35}, text:'一群小孩子把你当成了英雄，天天跟在你屁股后面。',
    choices:[ {text:'带他们玩', effects:{名望:5, 心智:5}, result:'你成了孩子们的偶像。虽然有点烦，但心里暖暖的。'} ] },
  { id:'f_18', name:'误喝药水', type:'funny', stage:'young1',
    condition:{}, text:'你误喝了一瓶药水，发现自己变成了透明人！效果将持续24小时。',
    choices:[
      {text:'到处恶作剧', effects:{名望:-5, 心智:5}, result:'你利用隐身能力到处恶作剧，被发现后名望大跌。'},
      {text:'安静等待', effects:{心智:3}, result:'你安静地等了24小时，药效消失后一切恢复正常。'}
    ] },
  { id:'f_19', name:'跟龙打赌', type:'funny', stage:'young2',
    condition:{心智_min:40}, text:'你遇到了一头看起来很和善的龙。它竟然要跟你打赌——猜硬币正反面。',
    choices:[
      {text:'正面', effects:{名望:15}, result:'你猜对了！龙愿赌服输，送了你一片龙鳞作为纪念。这可是无价之宝！'},
      {text:'反面', effects:{体能:5}, result:'你猜错了。龙哈哈大笑，然后轻轻拍了你一下——你飞出了十里地。'}
    ] },
  { id:'f_20', name:'完美日', type:'funny', stage:'young1',
    condition:{}, text:'今天不知道怎么回事，一切都异常顺利。吃饭有人请客，走路捡到钱，连天气都特别好。',
    choices:[ {text:'享受这美好的一天', effects:{灵力:3, 体能:3, 心智:3, 名望:3, 厄运值:-5}, result:'你度过了人生中最完美的一天。也许明天会下雨，但今天是完美的。'} ] },

  // ========== 补充多选项分支事件 ==========

  // 幼童期 - 命运分叉
  { id:'b_toddler_1', name:'神秘的石头', type:'daily', stage:'toddler',
    condition:{}, text:'你在河边捡到了一块会发光的石头。它散发着温暖的光芒，吸引着你。',
    choices:[
      {text:'握在手里感受', effects:{灵力:8, 厄运值:3}, result:'石头的光芒融入了你的身体，你感觉到了一股神秘的力量。但这股力量似乎也引起了某些存在的注意。'},
      {text:'拿回家给父母看', effects:{名望:3}, result:'你的父母认出了这是一块玛那水晶原石，把它卖了个好价钱。家里生活改善了不少。'},
      {text:'扔回河里', effects:{心智:5}, result:'不知为何，你觉得这块石头不应该被人拥有。你把它扔回了河里，心里感到一阵轻松。'}
    ] },

  { id:'b_toddler_2', name:'奇怪的访客', type:'story', stage:'toddler',
    condition:{厄运值_min:15}, text:'一个披着紫色斗篷的神秘人来到了你的村庄。他停在你家门口，用一种奇怪的眼神看着你。"这个孩子...有意思。"',
    choices:[
      {text:'躲到母亲身后', effects:{心智:3}, result:'你的母亲把你护在身后。神秘人笑了笑，留下一枚硬币就离开了。那枚硬币上刻着你从未见过的纹章。'},
      {text:'好奇地盯着他看', effects:{厄运值:5, 灵力:3}, tag:'witch_mark', result:'你与神秘人对视了。他的眼中闪过一丝紫色的光芒。"被标记了呢..."他喃喃自语后消失在空气中。你隐约感觉到有什么东西改变了。'},
      {text:'大声呼救', effects:{名望:2}, result:'村民们闻声赶来，神秘人已经消失了。村长面色凝重地说："以后看到这种人，一定要远离。"'}
    ] },

  // 孩童期 - 师傅选择（决定后续走向）
  { id:'b_child_1', name:'选择修行方向', type:'story', stage:'child',
    condition:{}, text:'你已经到了该认真学习的年纪。村里的长者问你想走哪条路。',
    choices:[
      {text:'学习剑术', effects:{体能:12, 心智:3}, tag:'sword_path', result:'你开始跟随一位退役老兵学习剑术。虽然训练艰苦，但你的身体素质突飞猛进。'},
      {text:'学习魔法基础', effects:{灵力:12, 心智:5}, tag:'magic_path', result:'你跟随一位流浪魔法使学习玛那操控。你发现自己对魔法有着不错的天赋。'},
      {text:'学习药草医术', effects:{灵力:5, 心智:8, 名望:3}, tag:'heal_path', result:'你跟随药师学习辨认草药和治病救人。你的心智和知识都在快速增长。'},
      {text:'什么都不想学', effects:{}, tag:'lazy_path', result:'你只想每天玩。虽然什么都没学到，但你过得很快乐。也许这也是一种活法。'}
    ] },

  { id:'b_child_2', name:'森林深处的声音', type:'story', stage:'child',
    condition:{灵力_min:20}, text:'你在森林里听到了一个微弱的声音在呼唤你的名字。声音来自森林深处，那里是大人们禁止进入的区域。',
    choices:[
      {text:'循着声音走去', effects:{灵力:10, 厄运值:8}, tag:'forest_voice', result:'你在森林深处发现了一棵巨大的古树。树上刻着古老的符文，你伸手触碰的瞬间，一股强大的玛那涌入你的体内。但你也被某种存在注意到了。'},
      {text:'害怕地跑回家', effects:{心智:5}, result:'你跑回了家，但那个声音在你脑海中回响了好几天才消失。'},
      {text:'告诉大人', effects:{名望:5, 心智:3}, result:'你告诉了村里的长者。长者面色严肃地在森林入口加了更多的警示牌。你因为诚实得到了表扬。'}
    ] },

  // 少年期 - 多线剧情
  { id:'b_teen_1', name:'十字路口', type:'story', stage:'youth',
    condition:{}, text:'你站在一个十字路口。左边通向王都，右边通向边境，前方是一片未知的荒野。你的冒险正式开始了。',
    choices:[
      {text:'前往王都', effects:{名望:8, 心智:3}, tag:'path_capital', result:'你踏上了前往王都的路。那里有更多的机遇，也有更多的危险。'},
      {text:'前往边境', effects:{体能:8, 心智:5}, tag:'path_border', result:'你选择了边境。那里虽然荒凉，但自由自在，适合磨练自己。'},
      {text:'进入荒野', effects:{体能:5, 灵力:5, 厄运值:5}, tag:'path_wild', result:'你走进了未知的荒野。每一步都充满危险，但你也发现了许多不为人知的秘密。'},
      {text:'留在村里', effects:{名望:3, 心智:3}, result:'你觉得外面太危险了，决定继续留在村里。但总有一天，你会离开的。'}
    ] },

  { id:'b_teen_2', name:'酒馆纠纷', type:'story', stage:'youth',
    condition:{}, text:'你在一家酒馆里吃饭，旁边的桌子上两群人吵了起来。一方是王国士兵，另一方是亚人族佣兵。眼看就要打起来了。',
    choices:[
      {text:'帮士兵说话', effects:{名望:8, 体能:3}, tag:'side_soldiers', result:'你站到了士兵一方。冲突平息后，士兵队长对你印象深刻，邀请你加入巡逻队。'},
      {text:'帮亚人族说话', effects:{名望:5, 心智:5}, tag:'side_beastmen', result:'你为亚人族辩护。佣兵首领对你竖起大拇指："难得有公正的人类。"'},
      {text:'居中调解', effects:{名望:10, 心智:8}, tag:'peacemaker', result:'你巧妙地化解了双方的矛盾。酒馆老板免了你的饭钱，两方人都对你刮目相看。'},
      {text:'看热闹', effects:{}, result:'你默默吃完了饭，看着他们打了一架后各自散去。世道就是这样。'}
    ] },

  { id:'b_teen_3', name:'深夜来客', type:'story', stage:'youth',
    condition:{厄运值_min:25}, text:'深夜，有人敲响了你的窗户。你打开窗，看到一个浑身是伤的年轻人。"求你...帮帮我...他们在追我..."',
    choices:[
      {text:'让他进来藏起来', effects:{名望:5, 心智:5, 厄运值:5}, tag:'helped_fugitive', result:'你把他藏在了地窖里。追兵来搜查时你成功骗过了他们。年轻人感激地说："我欠你一条命。"他留下了一块奇怪的徽章就走了。'},
      {text:'拒绝，关上窗户', effects:{心智:3}, result:'你关上了窗户。第二天你听说有人在街头被魔女教的人带走了。你不知道那是不是昨晚的人。'},
      {text:'通知卫兵', effects:{名望:8}, result:'你叫来了卫兵。年轻人被带走了，你得到了一笔赏金。但你后来听说那个人是被冤枉的...'}
    ] },

  // 青年前期 - 重大抉择
  { id:'b_young1_1', name:'命运的邀请', type:'story', stage:'young1',
    condition:{名望_min:35}, text:'你同时收到了三封邀请函：王都骑士团的入团邀请、边境魔法学院的入学通知、以及一封没有署名的紫色信件。',
    choices:[
      {text:'加入骑士团', effects:{体能:15, 名望:10}, tag:'join_knights', result:'你穿上了骑士团的制服。严格的训练开始了，但你知道这是成为强者的必经之路。'},
      {text:'进入魔法学院', effects:{灵力:15, 心智:5}, tag:'join_academy', result:'你踏入了魔法学院的大门。这里的知识浩如烟海，你如饥似渴地学习着。'},
      {text:'打开紫色信件', effects:{灵力:10, 心智:10, 厄运值:15}, tag:'open_purple_letter', result:'信中写着："如果你渴望真相，来梅札斯领的宅邸。"你的手指颤抖着——这封信散发着魔女的气息。'},
      {text:'三封都不理', effects:{}, result:'你觉得这些都不是你想要的。继续过自己的日子。'}
    ] },

  { id:'b_young1_2', name:'魔女教来袭', type:'story', stage:'young1',
    condition:{厄运值_min:35}, text:'魔女教的教徒袭击了你所在的城镇！到处是火光和惨叫声。你必须做出选择。',
    choices:[
      {text:'组织抵抗', effects:{体能:10, 名望:15, 心智:10}, tag:'fought_cult', result:'你挺身而出，组织幸存者进行抵抗。虽然伤亡惨重，但你成功守住了城镇的核心区域。你的名字被刻在了纪念碑上。'},
      {text:'带领平民撤离', effects:{名望:10, 心智:10}, tag:'evacuated_civilians', result:'你带领妇女和儿童从密道撤离。虽然城镇被毁了，但你保住了大部分人的性命。'},
      {text:'独自逃走', effects:{心智:-10}, result:'你在混乱中逃出了城镇。虽然活了下来，但幸存者的指责声让你夜不能寐。'},
      {text:'潜入敌营', effects:{心智:15, 厄运值:10}, tag:'infiltrated_cult', result:'你趁乱潜入了魔女教的临时营地，偷听到了他们的计划。这份情报后来拯救了更多的人。'}
    ] },

  { id:'b_young1_3', name:'爱蜜莉雅的困境', type:'story', stage:'young1',
    condition:{tag:'emilia', 名望_min:40}, text:'你得知爱蜜莉雅陷入了困境——其他王选候选人联合排挤她，罗兹瓦尔又不知在谋划什么。你决定怎么做？',
    choices:[
      {text:'公开为她辩护', effects:{名望:15, 厄运值:10}, tag:'defended_emilia', result:'你在王选会议上公开为爱蜜莉雅辩护。虽然遭到了其他阵营的敌视，但爱蜜莉雅感动得眼眶泛红："谢谢你...真的谢谢你。"'},
      {text:'暗中收集情报', effects:{心智:10, 名望:5}, tag:'spy_for_emilia', result:'你暗中为爱蜜莉雅阵营收集其他候选人的情报。你发现了很多不为人知的阴谋。'},
      {text:'去找罗兹瓦尔谈判', effects:{名望:5, 厄运值:10}, tag:'confronted_roswaal', result:'你去找罗兹瓦尔摊牌。"哦呀哦呀，真是有趣的人呢。"罗兹瓦尔笑着说，但他的眼中没有任何笑意。'},
      {text:'爱莫能助', effects:{}, result:'你想帮忙，但觉得自己力量不够。也许等你更强的时候再说吧。'}
    ] },

  // 青年后期 - 战争与抉择
  { id:'b_young2_1', name:'决战前夕', type:'story', stage:'young2',
    condition:{体能_min:45}, text:'大战在即。你作为核心战力之一，需要在战前会议上决定主攻方向。',
    choices:[
      {text:'正面突击', effects:{体能:15, 名望:10}, tag:'frontal_attack', result:'你率领突击队正面冲锋。虽然伤亡不小，但你成功突破了敌人的防线。'},
      {text:'侧翼包抄', effects:{心智:10, 名望:10}, tag:'flank_attack', result:'你的包抄策略大获成功。敌人被打了个措手不及。'},
      {text:'坚守阵地', effects:{体能:5, 心智:10, 名望:5}, tag:'defend_position', result:'你选择了最稳妥的策略。虽然没有辉煌的战果，但你最大限度地保全了兵力。'},
      {text:'独自执行秘密任务', effects:{体能:10, 心智:15, 厄运值:10}, tag:'solo_mission', result:'你独自潜入敌后，完成了不可能的任务。虽然差点回不来，但你的行动扭转了战局。'}
    ] },

  { id:'b_young2_2', name:'圣域试炼', type:'story', stage:'young2',
    condition:{灵力_min:50, 心智_min:40}, text:'你终于进入了圣域的核心区域。面前是试炼之门，门上刻着："你愿意面对自己最深的恐惧吗？"',
    choices:[
      {text:'毫不犹豫地进入', effects:{灵力:15, 心智:15, 厄运值:10}, tag:'sanctuary_trial', result:'试炼中，你面对了自己最深的恐惧——无尽的轮回与孤独。你战胜了心魔，获得了圣域的认可。'},
      {text:'做好准备再进入', effects:{灵力:10, 心智:10}, tag:'sanctuary_trial', result:'你花了三天时间准备。虽然试炼依然艰难，但充分的准备让你顺利通过。'},
      {text:'放弃试炼', effects:{}, result:'你觉得自己还没准备好。也许以后再来。'},
      {text:'试图强行破开', effects:{灵力:-10, 体能:-10, 厄运值:15}, result:'你试图用蛮力破开试炼之门。结果被反噬的力量弹飞了出去，受了重伤。'}
    ] },

  // 中年期 - 传承与抉择
  { id:'b_mid_1', name:'收徒', type:'story', stage:'middle',
    condition:{}, text:'一个天赋异禀的年轻人找到你，请求你收他为徒。但你发现他的身上有魔女教的标记。',
    choices:[
      {text:'收他为徒', effects:{名望:10, 心智:10, 厄运值:10}, tag:'took_disciple', result:'你决定给他一个机会。在你的教导下，他逐渐摆脱了魔女教的影响，成为了一个出色的冒险者。'},
      {text:'拒绝收徒', effects:{心智:5}, result:'你拒绝了他。后来你听说他加入了魔女教，成为了一名大罪司教的手下。你时常后悔当初的决定。'},
      {text:'交给教会处理', effects:{名望:5}, result:'你把他交给了教会。教会净化了他身上的魔女教印记，但他的天赋也因此消失了。'}
    ] },

  { id:'b_mid_2', name:'权力的诱惑', type:'story', stage:'middle',
    condition:{名望_min:50}, text:'一位权贵找上你，提出一个诱人的交易——他可以帮助你获得更高的地位和权力，但代价是你要帮他做一些不太光彩的事。',
    choices:[
      {text:'接受交易', effects:{名望:15, 厄运值:15, 心智:-5}, tag:'corrupt_deal', result:'你获得了梦寐以求的权力。但每当夜深人静，你都会想起那些因为你而受苦的人。'},
      {text:'拒绝交易', effects:{心智:10, 名望:5}, tag:'refused_corruption', result:'你拒绝了诱惑。虽然失去了晋升的机会，但你的心灵是自由的。'},
      {text:'假装答应，暗中收集证据', effects:{心智:15, 名望:10, 厄运值:10}, tag:'exposed_corruption', result:'你成功收集了权贵的罪证，将他绳之以法。你成为了正义的象征。'}
    ] },

  // 晚年期 - 人生终章
  { id:'b_old_1', name:'最后的抉择', type:'story', stage:'elder',
    condition:{}, text:'你的身体已经大不如前。在生命的最后阶段，你面前有三个选择。',
    choices:[
      {text:'回到故乡安度晚年', effects:{心智:10}, tag:'return_home', result:'你回到了出生的小村庄。那里的人还记得你。你在熟悉的地方度过了最后的时光。'},
      {text:'去寻找传说中的魔女', effects:{灵力:10, 厄运值:15}, tag:'seek_witch', result:'你拖着衰老的身体，去寻找传说中嫉妒魔女的居所。也许在生命的尽头，你终于有勇气面对她了。'},
      {text:'写下自己的故事', effects:{名望:15, 心智:10}, tag:'wrote_story', result:'你写下了自己一生的故事。这本书后来成为了露格尼卡王国的经典著作。'}
    ] },

  { id:'b_old_2', name:'传承', type:'story', stage:'elder',
    condition:{}, text:'你的弟子们围绕在你的床前。他们问你，这一生有什么遗憾吗？',
    choices:[
      {text:'没有遗憾', effects:{心智:10}, result:'你微笑着说："没有遗憾。"然后安详地闭上了眼睛。弟子们泣不成声。'},
      {text:'还有很多想做的事', effects:{}, result:'你叹了口气："还有太多想做的事。"弟子们记下了你的每一个愿望，发誓要替你完成。'},
      {text:'最大的遗憾是没能改变世界', effects:{名望:10}, result:'你说："最大的遗憾，是这个世界还是老样子。"弟子们沉默了。后来，他们中的一个真的改变了这个世界。'}
    ] },
];
