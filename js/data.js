// PBTI 屎格测试 - 数据与计分模型
// 维度: Anywhere/Comfort, Body/Mind, Mission/Lifestyle, Free/Private

export const TRAIT_LABELS = {
  Coffee: { name: '咖啡触发', emoji: '☕' },
  Phone: { name: '手机不离', emoji: '📱' },
  LongSession: { name: '久坐型', emoji: '🛋️' },
  BathroomCritic: { name: '厕所评论家', emoji: '🔍' },
  FlushCover: { name: '冲水掩护', emoji: '🌊' },
  Layer: { name: '垫纸型', emoji: '🧻' },
  RiskTaker: { name: '冒险型', emoji: '🎲' },
  Vacation: { name: '旅行便秘', emoji: '🧳' },
  OfficeAvoider: { name: '办公室回避', emoji: '🏢' },
  GroupChat: { name: '群聊回复', emoji: '💬' },
  Speed: { name: '速战速决', emoji: '⏱️' },
  Luxury: { name: '精致型', emoji: '👑' },
  Silent: { name: '静音型', emoji: '🤫' },
  Phantom: { name: '幽灵型', emoji: '👻' },
  Nervous: { name: '紧张触发', emoji: '😰' },
  Schedule: { name: '定时型', emoji: '⏰' },
  Emergency: { name: '突发型', emoji: '🚨' },
  PreEvent: { name: '活动前清空', emoji: '🎯' },
  PostMeal: { name: '饭后型', emoji: '🍚' },
  Mystery: { name: '神秘型', emoji: '❓' },
  Squat: { name: '蹲姿型', emoji: '🦵' },
  Noisy: { name: '放飞型', emoji: '📢' },
  CourtesyFlush: { name: '礼貌冲水', emoji: '🚽' },
  Home: { name: '居家型', emoji: '🏠' },
  Public: { name: '公共型', emoji: '🚻' }
};

export const QUESTIONS = [
  { id: 1, q: '朋友家突然肚子痛，你会：', options: [
    { text: '立刻借用朋友家厕所', dim: { Anywhere: 2, Free: 1 }, trait: { Public: 1 } },
    { text: '忍着，回家再说', dim: { Comfort: 1, Private: 2 }, trait: { Home: 1 } },
    { text: '跟朋友打个招呼再上', dim: { Anywhere: 1, Body: 1 }, trait: { RiskTaker: 1 } },
    { text: '直接说"我去趟厕所"自然走', dim: { Anywhere: 2, Body: 1 }, trait: { Public: 1 } }
  ]},
  { id: 2, q: '你走进公共厕所，发现里面已经有人，你会：', options: [
    { text: '隔壁隔间直接上', dim: { Anywhere: 2, Free: 1 }, trait: { Public: 1 } },
    { text: '退出去等一等', dim: { Private: 2 }, trait: { Silent: 1 } },
    { text: '看哪个隔间没人就进哪个', dim: { Mission: 1 }, trait: { Speed: 1 } },
    { text: '换楼层找空的', dim: { Private: 2 }, trait: { BathroomCritic: 1 } }
  ]},
  { id: 3, q: '上着厕所呢，发现手机忘拿了。你：', options: [
    { text: '算了，就这样上完', dim: { Mission: 2 }, trait: { Silent: 1 } },
    { text: '不行，得擦完手去拿', dim: { Lifestyle: 2 }, trait: { Phone: 1 } },
    { text: '赶紧完事去拿手机', dim: { Mission: 1 }, trait: { Speed: 1 } },
    { text: '出去拿手机顺便回来继续', dim: { Lifestyle: 2 }, trait: { Phone: 1 } }
  ]},
  { id: 4, q: '你觉得最幸福的厕所：', options: [
    { text: '自己家的', dim: { Comfort: 2, Private: 1 }, trait: { Home: 1 } },
    { text: '五星酒店那种', dim: { Comfort: 2 }, trait: { Luxury: 1 } },
    { text: '干净无味就行', dim: { Anywhere: 1 }, trait: { Public: 1 } },
    { text: '有音乐有香氛的', dim: { Lifestyle: 2 }, trait: { Luxury: 1 } }
  ]},
  { id: 5, q: '喝完一杯冰美式，你通常会：', options: [
    { text: '10 分钟内必去', dim: { Body: 2 }, trait: { Coffee: 1 } },
    { text: '看当天身体状态', dim: { Mind: 1 }, trait: { Mystery: 1 } },
    { text: '一定喝完立刻去', dim: { Body: 2, Free: 1 }, trait: { Coffee: 1 } },
    { text: '没什么特别反应', dim: { Mind: 1 }, trait: { Schedule: 1 } }
  ]},
  { id: 6, q: '你的大号时间一般为：', options: [
    { text: '早上起床后', dim: { Body: 2 }, trait: { Schedule: 1 } },
    { text: '晚上睡前', dim: { Body: 1 }, trait: { Schedule: 1 } },
    { text: '没有固定时间', dim: { Mind: 2 }, trait: { Mystery: 1 } },
    { text: '餐后 30 分钟内', dim: { Body: 2 }, trait: { PostMeal: 1 } }
  ]},
  { id: 7, q: '你正上着厕所，隔壁隔间突然有人进来，你会：', options: [
    { text: '加速解决', dim: { Mission: 2 }, trait: { Speed: 1 } },
    { text: '不影响我，继续自己的', dim: { Free: 2 }, trait: { Noisy: 1 } },
    { text: '有点尴尬，加快速度', dim: { Private: 1 }, trait: { Silent: 1 } },
    { text: '默默等他先出去', dim: { Private: 2 }, trait: { Silent: 1 } }
  ]},
  { id: 8, q: '旅游第一天，你：', options: [
    { text: '到了酒店先熟悉厕所', dim: { Comfort: 2 }, trait: { Home: 1 } },
    { text: '完全没问题，跟在家一样', dim: { Anywhere: 2 }, trait: { Public: 1 } },
    { text: '容易不顺', dim: { Mind: 2 }, trait: { Vacation: 1 } },
    { text: '第二天才顺利', dim: { Mind: 1 }, trait: { Vacation: 1 } }
  ]},
  { id: 9, q: '上厕所你最常干的事儿是：', options: [
    { text: '刷手机', dim: { Lifestyle: 2 }, trait: { Phone: 1 } },
    { text: '闭眼思考人生', dim: { Lifestyle: 2 }, trait: { LongSession: 1 } },
    { text: '速战速决', dim: { Mission: 2 }, trait: { Speed: 1 } },
    { text: '回群消息', dim: { Lifestyle: 1, Free: 1 }, trait: { GroupChat: 1 } }
  ]},
  { id: 10, q: '关于厕所卫生纸：', options: [
    { text: '湿厕纸是必备', dim: { Comfort: 2 }, trait: { Luxury: 1 } },
    { text: '干纸就够了', dim: { Mission: 1 }, trait: { Speed: 1 } },
    { text: '出门会自备湿巾', dim: { Comfort: 2 }, trait: { Luxury: 1 } },
    { text: '用完就完了', dim: { Anywhere: 1 }, trait: { Public: 1 } }
  ]},
  { id: 11, q: '今天在公司突然肚子疼，你会：', options: [
    { text: '速战速决，不影响工作', dim: { Anywhere: 1, Mission: 1 }, trait: { Speed: 1 } },
    { text: '找一个没人的隔间慢慢来', dim: { Private: 2 }, trait: { OfficeAvoider: 1 } },
    { text: '等回家再上', dim: { Comfort: 1, Private: 1 }, trait: { Home: 1 } },
    { text: '找楼层最远的厕所', dim: { Private: 2 }, trait: { BathroomCritic: 1 } }
  ]},
  { id: 12, q: '重要场合（考试、面试、演讲）开始前，你通常会：', options: [
    { text: '必去一次', dim: { Mind: 2 }, trait: { PreEvent: 1 } },
    { text: '紧张到必去两次', dim: { Mind: 2 }, trait: { Nervous: 1 } },
    { text: '没特别感觉', dim: { Body: 1 }, trait: { Schedule: 1 } },
    { text: '看当天身体状态', dim: { Mind: 1 }, trait: { Mystery: 1 } }
  ]},
  { id: 13, q: '拉到一半你会不会先冲一次水？', options: [
    { text: '一定会，减少味道', dim: { Mission: 1 }, trait: { CourtesyFlush: 1 } },
    { text: '冲水声盖住声音', dim: { Mission: 1 }, trait: { FlushCover: 1 } },
    { text: '不会，攒着', dim: { Mission: 2 }, trait: { Silent: 1 } },
    { text: '不会，全拉完一起冲', dim: { Mission: 1 }, trait: { Speed: 1 } }
  ]},
  { id: 14, q: '发现外面厕所马桶看起来不太干净，你会：', options: [
    { text: '垫纸再上', dim: { Comfort: 2 }, trait: { Layer: 1 } },
    { text: '换一个隔间', dim: { Private: 1 }, trait: { BathroomCritic: 1 } },
    { text: '直接上，无所谓', dim: { Anywhere: 2 }, trait: { Public: 1 } },
    { text: '算了，憋回去', dim: { Comfort: 2 }, trait: { Home: 1 } }
  ]},
  { id: 15, q: '如果担心别人听见你上厕所的声音，你通常会：', options: [
    { text: '冲水掩护', dim: { Mission: 1 }, trait: { FlushCover: 1 } },
    { text: '动作很轻', dim: { Mission: 1 }, trait: { Silent: 1 } },
    { text: '没那么在意', dim: { Free: 2 }, trait: { Noisy: 1 } },
    { text: '等没人再上', dim: { Private: 2 }, trait: { Silent: 1 } }
  ]},
  { id: 16, q: '朋友推荐一家餐厅时，你会关心的是：', options: [
    { text: '厕所在哪，干净吗', dim: { Comfort: 2 }, trait: { BathroomCritic: 1 } },
    { text: '味道怎么样', dim: { Anywhere: 1 }, trait: { Schedule: 1 } },
    { text: '整体氛围', dim: { Lifestyle: 1 }, trait: { Luxury: 1 } },
    { text: '距离远近', dim: { Anywhere: 1 }, trait: { Public: 1 } }
  ]},
  { id: 17, q: '在厕所里，你最怕的事儿是：', options: [
    { text: '没纸了', dim: { Mission: 1 }, trait: { BathroomCritic: 1 } },
    { text: '有人闯进来', dim: { Private: 2 }, trait: { Silent: 1 } },
    { text: '蹲太久腿麻', dim: { Lifestyle: 2 }, trait: { LongSession: 1 } },
    { text: '信号不好刷不动手机', dim: { Lifestyle: 2 }, trait: { Phone: 1 } }
  ]},
  { id: 18, q: '在外面突然有了便意，附近没厕所，你会：', options: [
    { text: '立刻找最近的', dim: { Anywhere: 1, Free: 1 }, trait: { Emergency: 1 } },
    { text: '忍着，回家', dim: { Comfort: 1, Private: 1 }, trait: { Home: 1 } },
    { text: '看心情', dim: { Mind: 2 }, trait: { Mystery: 1 } },
    { text: '找商场/咖啡店', dim: { Anywhere: 2 }, trait: { Public: 1 } }
  ]},
  { id: 19, q: '如厕结束，你会：', options: [
    { text: '检查一遍再走', dim: { Comfort: 1 }, trait: { BathroomCritic: 1 } },
    { text: '速战速决', dim: { Mission: 2 }, trait: { Speed: 1 } },
    { text: '蹲着再玩会儿', dim: { Lifestyle: 2 }, trait: { LongSession: 1 } },
    { text: '冲水走人', dim: { Anywhere: 1 }, trait: { Silent: 1 } }
  ]},
  { id: 20, q: '下面哪句话最像你：', options: [
    { text: '我在家外面不上大的', dim: { Comfort: 2, Private: 1 }, trait: { Home: 1 } },
    { text: '出门第 3 天最痛苦', dim: { Mind: 2 }, trait: { Vacation: 1 } },
    { text: '咖啡是肠道启动器', dim: { Body: 2 }, trait: { Coffee: 1 } },
    { text: '速战速决，从不刷手机', dim: { Mission: 2 }, trait: { Speed: 1 } }
  ]}
];

export function calculateResult(answers) {
  const dim = { Anywhere: 0, Comfort: 0, Body: 0, Mind: 0, Mission: 0, Lifestyle: 0, Free: 0, Private: 0 };
  const traitScore = {};
  answers.forEach((ansIdx, qIdx) => {
    if (ansIdx == null) return;
    const opt = QUESTIONS[qIdx].options[ansIdx];
    Object.entries(opt.dim).forEach(([k, v]) => { dim[k] += v; });
    Object.entries(opt.trait).forEach(([k, v]) => { traitScore[k] = (traitScore[k] || 0) + v; });
  });
  const key = [
    dim.Anywhere >= dim.Comfort ? 'Anywhere' : 'Comfort',
    dim.Body >= dim.Mind ? 'Body' : 'Mind',
    dim.Mission >= dim.Lifestyle ? 'Mission' : 'Lifestyle',
    dim.Free >= dim.Private ? 'Free' : 'Private'
  ].join('_');
  const topTraits = Object.entries(traitScore)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([k]) => k);
  return { key, topTraits, dim };
}