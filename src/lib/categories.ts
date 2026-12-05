export type LensCategoryId = 'philosophy' | 'psychology' | 'reverse' | 'strategy';

export interface CategoryMeta {
  id: LensCategoryId;
  name: string;
  short: string;
  desc: string;
}

export const CATEGORIES: Record<LensCategoryId, CategoryMeta> = {
  philosophy: {
    id: 'philosophy',
    name: '哲学・思想',
    short: '哲学',
    desc: '倫理観・正義の矛盾・実存の意味を思想のフレームワークから解く',
  },
  psychology: {
    id: 'psychology',
    name: '心理・行動科学',
    short: '心理',
    desc: 'トラウマ・防衛機制・人間関係・無意識の行動原理を解剖する',
  },
  reverse: {
    id: 'reverse',
    name: '立場反転・メタ',
    short: '立場反転',
    desc: '悪役・敗者・一般市民の目線から、主人公の「正義」を逆照射する',
  },
  strategy: {
    id: 'strategy',
    name: '社会・戦略・実務',
    short: '戦略',
    desc: '権力構造・意思決定・組織統治の合理性と欠陥を冷徹に測る',
  },
};

export const CATEGORY_LIST = Object.values(CATEGORIES);
