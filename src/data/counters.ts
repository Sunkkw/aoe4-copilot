import type { CounterRule } from '../types';

export const UNIT_COUNTERS: CounterRule[] = [
  {
    enemy: '骑手 / 骑士 (骑兵)',
    counter: '长矛兵',
    hotkeyRef: 'train_spearman',
    tip: '长矛打骑兵有巨额加成，记得守在农民旁边',
  },
  {
    enemy: '弓箭手 / 诸葛弩 / 远程',
    counter: '骑手 / 重步兵',
    hotkeyRef: 'train_horseman',
    tip: '骑手高远防且对远程加成，绕后切弓兵最爽',
  },
  {
    enemy: '长矛兵 (轻甲步兵)',
    counter: '弓箭手',
    hotkeyRef: 'train_archer',
    tip: '远程点射长矛兵，边打边退风筝',
  },
  {
    enemy: '武士 / 重步兵 / 重装骑士',
    counter: '弩手 (城堡时代)',
    hotkeyRef: 'train_crossbow',
    tip: '弓箭打不动重甲，升城堡立刻转弩手破甲',
  },
  {
    enemy: '大群远程 / 密集步兵',
    counter: '轻型投石车',
    hotkeyRef: 'build_siege_workshop',
    tip: '城堡时代攻城武器厂出投石车一炮清场',
  },
  {
    enemy: '敌方投石车 / 攻城器',
    counter: '扭力弩炮 / 骑手',
    hotkeyRef: 'train_horseman',
    tip: '骑手贴脸火把拆车，或出扭力弩炮远程对狙',
  },
];

export const BEGINNER_GOLDEN_RULES: string[] = [
  '不断农比微操重要 10 倍：宁可死两队兵，别让城镇中心空转',
  '资源花出去才是战斗力：木头/食物超 600 就拍第二个兵营/靶场',
  '接战按 A + 左键攻击移动，别右键点单个敌人发呆挨打',
  '被骚扰按 G 进哨站/TC 保农民，赶跑敌人按 D 立刻继续采',
];
