const featureData = (() => {
 const site = 'https://www.otomate.jp/shinrei/';
 const profiles = [
  [
   '地野 めい奈', '※仅名可更改', '',
   '癒やしの巫女', '',
   '立志成为绘本作家的大三学生。因意外事故丧命后，在祖母过去曾讲述过的童话世界「疑似世界」中苏醒。与神隷们相遇后，作为能够治愈他们「秽」的唯一存在——「巫女」，开始面对残酷的命运。',
   '#ff587c'
  ],
  [
   'アマテラス', '天照', '福山 潤',
   '天照組 · 組長', '能力：【隷媒】触碰故人遗物与死者对话',
   '天照组组长。温和体贴，被周围人如太阳般敬仰。怀着「不想再失去任何人」的强烈责任感，即便身处残酷战斗之中，也始终温柔引导着主人公与同伴。',
   '#d9932b'
  ],
  [
   'マネキネコ', '招财猫', '木村 良平',
   '天照組 · 若頭', '能力：【隷跳】操控作用于肉体的重力',
   '隶属于天照组的若头。飘逸难测、让人捉摸不透，不擅长应付像组长天照那样「温暖的人」。对主人公原本生活的现实世界兴致勃勃，像猫一样自由随性又平易近人。',
   '#c46b3b'
  ],
  [
   'ツクヨミ', '月读', '佐藤 拓也',
   '月夜見組 · 組長', '能力：不明',
   '率领月夜见组的组长。为了改变残酷的疑似世界，怀抱坚定的理想与信念而战。头脑敏锐、以研究者闻名，言谈略显独特。无人知晓他作为神隷的能力究竟是什么。',
   '#3d7cc9'
  ],
  [
   'クズノハギツネ', '葛叶狐', '梶原 岳人',
   '月夜見組 · 新人', '能力：【隷幻】令对象陷入幻觉',
   '隶属于月夜见组的新人神隷。因过去的某段经历，对虚玉怀有非同寻常的憎恨与愤怒。一方面温柔体贴、想将主人公护在自己能守护的范围内，另一方面也有着善妒的一面。',
   '#5a8ea8'
  ],
  [
   'スサノオ', '须佐之男', '阿座上 洋平',
   '須佐之男組 · 組長', '能力：【隷伝】与虚玉对话',
   '须佐之男组的年轻组长。爽朗重情义、表里如一，连对身为敌人的虚玉也会心怀同情。一心想将主人公送回原本和平的世界，待她十分热心并全力守护。',
   '#d94343'
  ],
  [
   'ヤマタノオロチ', '八岐大蛇', '前野 智昭',
   '須佐之男組 · 若頭', '能力：【隷縛】停止对象行动与时间',
   '须佐之男组中最稳重可靠的大人系神隷。言辞严厉、对谁都不用敬语，态度显得有些桀骜不驯，但始终冷静沉着、遇事波澜不惊，内心深处藏着不可动摇的强烈正义感。',
   '#2e8f82'
  ]
 ];

 return {
  work: {
   name: '神隷心中',
   original: '神隷心中（シンレイシンジュウ）',
   platform: 'NINTENDO SWITCH　/　OTOMATE',
   hero: "art/hero-1.webp",
   logo: "art/logo-2.webp",
   date: '2027年',
   dateNote: '发售预定',
   links: [
    ['日版官网', site],
    ['官方 X', 'https://x.com/shinrei_otomate']
   ],
   footer: [
    ['官方 X', 'https://x.com/shinrei_otomate'],
    ['日版官网', site]
   ],
   castSource: ['官网角色介绍', site + 'chara/'],
   news: true,
   inlineStory: true,
   gallerySpeed: 0
  },
  characters: profiles.map(([name, cn, voice, role, ability, description, tint], i) => ({
   name,
   cn,
   original: name,
   voice,
   role,
   ability,
   description,
   tint,
   art: ["art/art-3.webp","art/art-7.webp","art/art-11.webp","art/art-15.webp","art/art-19.webp","art/art-23.webp","art/art-27.webp"][i],
   navi: ["art/navi-4.webp","art/navi-8.webp","art/navi-12.webp","art/navi-16.webp","art/navi-20.webp","art/navi-24.webp","art/navi-28.webp"][i],
   nameArt: ["art/nameArt-5.webp","art/nameArt-9.webp","art/nameArt-13.webp","art/nameArt-17.webp","art/nameArt-21.webp","art/nameArt-25.webp","art/nameArt-29.webp"][i],
   crest: ["art/crest-6.webp","art/crest-10.webp","art/crest-14.webp","art/crest-18.webp","art/crest-22.webp","art/crest-26.webp","art/crest-30.webp"][i]
  })),
  gallery: [],
  editions: [],
  shops: []
 };
})();
