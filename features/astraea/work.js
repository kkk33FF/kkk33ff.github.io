const featureData = (() => {
 const site = 'https://sin-of-astraea.com/';
 const wp = 'https://i0.wp.com/sin-of-astraea.com/wp-content/uploads/';
 const raw = 'https://sin-of-astraea.com/wp-content/uploads/';

 const profiles = [
  {
   id: 'rebecca',
   name: 'レベッカ・アシュレイ',
   en: 'REBECCA ASHLEY',
   cn: '蕾贝卡·阿什利（※仅名可更改）',
   voice: '',
   role: 'GFPA · 第11情報調査室（イレブン）刑事',
   tagline: '「我只是想知道真相而已。绝不能在这里停下脚步。」',
   stats: '24岁 / 160cm',
   description: '本作主人公，市警出身的实干派刑警。昔日搭档神秘失踪，搜查却在不自然的情况下被中止。为了追求更强权限与公正而加入 GFPA，却在冷遇中被调往被称为「最终处置场」的イレブン。擅长枪械与体术，不输给普通男性的战斗力。',
   tint: '#d998ad',
   art: "art/art-3.webp",
   navi: "art/navi-4.webp",
   bgArt: "art/crest-5.webp",
   page: site + 'rebecca/'
  },
  {
   id: 'axel',
   name: 'アクセル・バレット',
   en: 'AXEL BULLET',
   cn: '阿克塞尔·巴雷特',
   voice: '石川 界人',
   role: 'イレブン所属 · 刑事（イレブンの猟犬）',
   tagline: '「案件线索都吊在眼前了，我怎么可能坐得住。」',
   stats: '26岁 / 182cm / 7月2日',
   description: '与主人公同样出身市警的武斗派刑警，被称为「イレブン的猎犬」。精通枪械与格斗，直觉敏锐，曾在犯罪率最高的地区身经百战。喜怒哀乐分明、嘴上略显不饶人；为了追查某起事件的真相而入局，但对 GFPA 本身并不太信任。',
   tint: '#e04252',
   art: "art/art-6.webp",
   navi: "art/navi-7.webp",
   bgArt: "art/crest-8.webp",
   page: site + 'axel/'
  },
  {
   id: 'ewan',
   name: 'ユアン・ライネス',
   en: 'EWAN REINES',
   cn: '尤安·莱尼斯',
   voice: '岡本 信彦',
   role: 'イレブン所属 · 天才情報分析官',
   tagline: '「时刻寻找能钻进去的破绽，算是我的职业病呢。」',
   stats: '23岁 / 178cm / 2月1日',
   description: '计算机专家，拥有 IQ180 以上的头脑，掌控着网络上的各类数据。平时在办公室提供后方支援，但根据搜查需要也会经常被拉到现场。带着神秘性感气质的中性青年，表面飘逸随性、容易相处，内心却极其冷静疏离。',
   tint: '#a776e8',
   art: "art/art-9.webp",
   navi: "art/navi-10.webp",
   bgArt: "art/crest-11.webp",
   page: site + 'ewan/'
  },
  {
   id: 'liam',
   name: 'リアム・レミントン',
   en: 'LIAM REMINGTON',
   cn: '利亚姆·雷明顿',
   voice: '小西 克幸',
   role: 'イレブン室長 · 冷静沈着な上司',
   tagline: '「不要只是努力别拖我后腿，要跟我用同样的速度奔跑。」',
   stats: '31岁 / 185cm / 10月9日',
   description: 'イレブン的室长，主人公等人的上司。始终保持着优雅冷静与铁壁般的扑克脸，统率着一群性格各异的部下，有时也会下达冷酷无情的命令。私生活成谜，信奉守护「绝大多数善良之人的幸福」，为此不惜牺牲少数。',
   tint: '#34b8a8',
   art: "art/art-12.webp",
   navi: "art/navi-13.webp",
   bgArt: "art/crest-14.webp",
   page: site + 'liam/'
  },
  {
   id: 'lorenzo',
   name: 'ロレンツォ・カルヴァノ',
   en: 'LORENZO CALVANO',
   cn: '洛伦佐·卡尔瓦诺',
   voice: '古川 慎',
   role: '大企業社長 ／ マフィア「メッザルーナ」首領',
   tagline: '「双面的香巴拉之狼。」',
   stats: '29岁 / 185cm / 12月18日',
   description: '表身份是大型国际物流企业社长、言谈温和的绅士；真实身份则是实控埃尔卡达的两大黑帮之一「梅萨露娜」的首领。一旦回归暗面，便会化为威压冷酷的支配者，企图铲除敌对帮派、统一地下世界。胆识过人且极具魅力，令无数部下甘愿追随。',
   tint: '#d95598',
   art: "art/art-15.webp",
   navi: "art/navi-16.webp",
   bgArt: "art/crest-17.webp",
   page: site + 'lorenzo/'
  },
  {
   id: 'louis',
   name: 'ルイス・ベルテ',
   en: 'LOUIS BERTE',
   cn: '路易斯·贝尔特',
   voice: '木村 良平',
   role: 'ガルテナス連邦議会 · 上院議員',
   tagline: '「披着天使微笑的政治家。」',
   stats: '27岁 / 180cm / 5月14日',
   description: '加尔特纳斯联邦议会上院议员兼社会调和党党首，当下最受瞩目的年轻政治家。性格温和柔顺、热心慈善，以「天使般的微笑」俘获大众，却因过于完美而隐隐透着几分可疑。身处政界时，则展现出对任何对手都绝不屈服的强韧意志。',
   tint: '#64a6e3',
   art: "art/art-18.webp",
   navi: "art/navi-19.webp",
   bgArt: "art/crest-20.webp",
   page: site + 'louis/'
  },
  {
   id: 'jean',
   name: 'ジャン・ウォーカー',
   en: 'JEAN WALKER',
   cn: '让·沃克',
   voice: '鈴木 崚汰',
   role: '市警時代の先輩 · 生死不明の元相棒',
   tagline: '「背后就交给我。你只要笔直地看着前方就行了。」',
   stats: '28岁 / 182cm / 9月12日',
   description: '主人公在市警时代的前辈与昔日搭档。在共同侦办案件的过程中赢得主人公的深厚信任，是如兄长般可靠的存在。八个月前突然神秘失踪，搜查也在不自然的情况下被中止，至今仍生死不明、下落成谜。',
   tint: '#5480e0',
   art: "art/art-21.webp",
   navi: "art/navi-22.webp",
   bgArt: "art/crest-23.webp",
   page: site + 'jean/'
  }
 ];

 const gallery = [
  {
   title: '第 11 情报调查室 · 搜查会议',
   thumb: "art/thumb-25.webp",
   image: "art/image-24.webp",
   source: site + 'gallery/',
   dialogue: [
    ['speech', 'バレット刑事、説明を。', 'リアム'],
    ['speech', 'はい。大手新聞社「ロサマリア・タイムズ」の記者、マシュー・オブライエン失踪事案について。', 'アクセル']
   ]
  },
  {
   title: 'アクセル · 绝不消失的承诺',
   thumb: "art/thumb-27.webp",
   image: "art/image-26.webp",
   source: site + 'gallery/',
   dialogue: [
    ['speech', 'オレはいなくならない。心配いらないから、今は泣けよ。', 'アクセル']
   ]
  },
  {
   title: 'アクセル · 墓地重逢',
   thumb: "art/thumb-29.webp",
   image: "art/image-28.webp",
   source: site + 'gallery/',
   dialogue: [
    ['speech', 'アクセル！？', 'レベッカ'],
    ['speech', '驚いたな。アンタ、なんでここに？', 'アクセル']
   ]
  },
  {
   title: 'ユアン · 共通 CG 01',
   thumb: "art/thumb-31.webp",
   image: "art/image-30.webp",
   source: site + 'gallery/'
  },
  {
   title: 'ユアン · 共通 CG 02',
   thumb: "art/thumb-33.webp",
   image: "art/image-32.webp",
   source: site + 'gallery/'
  },
  {
   title: 'リアム · 共通 CG 01',
   thumb: "art/thumb-35.webp",
   image: "art/image-34.webp",
   source: site + 'gallery/'
  },
  {
   title: 'ロレンツォ · 共通 CG 01',
   thumb: "art/thumb-37.webp",
   image: "art/image-36.webp",
   source: site + 'gallery/'
  },
  {
   title: 'ルイス · 紧急处置',
   thumb: "art/thumb-39.webp",
   image: "art/image-38.webp",
   source: site + 'gallery/',
   dialogue: [
    ['speech', '化学熱傷を甘く見ない方がいい。シャンバラタワーには専属の産業医が常勤している。まずは速やかな応急処置を。', 'ルイス']
   ]
  },
  {
   title: 'ジャン · 不止是搭档',
   thumb: "art/thumb-41.webp",
   image: "art/image-40.webp",
   source: site + 'gallery/',
   dialogue: [
    ['speech', 'だったら、ただの「相棒」じゃ物足りないだろ。お望みなら……これ以上ないくらい甘やかして、おまえが抗えなくなるまで、満たしてやることもできる。', 'ジャン']
   ]
  },
  {
   title: 'リアム · NEW CG',
   thumb: "art/thumb-43.webp",
   image: "art/image-42.webp",
   source: site + 'gallery/'
  },
  {
   title: 'ロレンツォ · NEW CG',
   thumb: "art/thumb-45.webp",
   image: "art/image-44.webp",
   source: site + 'gallery/'
  }
 ];

 const pkgCover = "art/cover-46.webp";
 const spBoxImg = "art/cover-47.webp";

 const editions = [
  {
   region: '繁體中文版',
   date: '2027 年內預定',
   cover: pkgCover,
   prices: [
    ['發行代理', '傑仕登（Justdan）'],
    ['字幕 / 語音', '繁體中文 / 日語'],
    ['建議售價', '待公佈']
   ],
   source: site + '2026/10/19/localize/',
   items: [
    ['亞洲本地化確定', '由傑仕登負責台灣及香港地區發行，確定登陸 Nintendo Switch，收錄繁體中文字幕與日語語音。', pkgCover]
   ],
   note: '繁體中文版具體發售日、限定版內容與售價待傑仕登後續公佈。'
  },
  {
   region: '日文版',
   date: '2027.03.25（木）',
   cover: spBoxImg,
   prices: [
    ['通常版', '¥8,580'],
    ['特裝版', '¥14,080'],
    ['下載版', '¥8,580']
   ],
   source: site + 'product/',
   items: [
    ['特裝版總覽', '內含遊戲本體、廣播劇 CD、原聲帶 DL 卡、事件紀錄資料及證據品周邊一式。', spBoxImg],
    ['Confidential Audio Archives', '廣播劇 CD《Episode.0》（8 名角色出演）＋ 原聲帶 DL 卡（序號下載 MP3，設有下載期限）。', spBoxImg],
    ['Case Dossier Envelope', '角色與世界觀設定資料、新寫短篇故事（SS）等機密檔案資料。', pkgCover],
    ['Evidence Collection', '「第 11 情報調查室」所屬徽章風胸針、「貓廚房」吉祥物一對壓克力鑰匙扣、模切貼紙 22 張套裝。', spBoxImg]
   ],
   note: '以上為含稅建議售價，CERO D（17 歲以上對象）。各通路另有店鋪限定套組與早期預約特典。'
  }
 ];

 const shops = [
  {
   name: 'Animate（アニメイト）',
   original: 'アニメイト',
   links: [{url: 'https://www.animate-onlineshop.jp/products/list.php?mode=search&smt=%E3%82%A2%E3%82%B9%E3%83%88%E3%83%A9%E3%82%A4%E3%82%A2%E3%81%AE%E7%BD%AA%E5%92%8E', label: '前往 Animate 預約'}],
   sets: [
    {
     name: 'アニメイト限定セット',
     images: [wp + '2026/10/%E3%80%90%E3%82%A2%E3%82%B9%E7%BD%AA%E3%80%91%E6%B3%95%E4%BA%BA%E8%A8%B4%E6%B1%82%E7%94%BB%E5%83%8F_%E3%82%A2%E3%83%8B%E3%83%A1%E3%82%A4%E3%83%88_1600px_1015%E4%BF%AE%E6%AD%A3_%E3%82%BB%E3%83%83%E3%83%88-2.png?resize=1140%2C1140&ssl=1'],
     note: '限定小冊子 2 冊（附電子版）、角色留言明信片 6 種、ウエハラ蜂新繪徽章 3 個＆立牌 3 個、廣播劇音頻《The Ultimate Detective Ashley Trivia Quiz!》（アクセル・ロレンツォ・ジャン）、迷你相片 3 張。'
    },
    {
     name: 'アニメイト無償特典',
     images: [wp + '2026/10/%E3%80%90%E3%82%A2%E3%82%B9%E7%BD%AA%E3%80%91%E6%B3%95%E4%BA%BA%E8%A8%B4%E6%B1%82%E7%94%BB%E5%83%8F_%E3%82%A2%E3%83%8B%E3%83%A1%E3%82%A4%E3%83%88_1600px_1015%E4%BF%AE%E6%AD%A3_%E7%84%A1%E5%84%9F%E3%82%BB%E3%83%83%E3%83%88.png?resize=800%2C800&ssl=1'],
     note: '廣播劇音頻《The Ultimate Detective Ashley Trivia Quiz!》、ウエハラ蜂新繪迷你相片 3 張。'
    }
   ]
  },
  {
   name: 'Stella Worth（ステラワース）',
   original: 'ステラワース',
   links: [{url: 'https://www.stellaworth.co.jp/shop/item_list.php?category_id=QjZ3S3iSFZ2&kw=%83A%83X%83g%83%89%83C%83A%82%CC%8D%DF%99%E9', label: '前往 Stella Worth 預約'}],
   sets: [
    {
     name: 'キャラ別特裝版＋スペシャルステラセット',
     images: [wp + '2026/10/%E3%80%90%E3%82%A2%E3%82%B9%E7%BD%AA%E3%80%91%E6%B3%95%E4%BA%BA%E8%A8%B4%E6%B1%82%E7%94%BB%E5%83%8F_%E3%82%AD%E3%83%A3%E3%83%A9%E5%88%A5%E7%89%B9%E8%A3%85%E7%89%88_1600px_%E3%82%AD%E3%83%A3%E3%83%A9%E5%88%A5%E7%89%B9%E8%A3%85%E7%89%88-2.png?resize=1140%2C1140&ssl=1'],
     note: '角色別大立牌（13~15cm）、六角形徽章、迷你相卡 ＋ 下方スペシャルステラセット全部內容。'
    },
    {
     name: 'スペシャルステラセット',
     images: [wp + '2026/10/%E3%80%90%E3%82%A2%E3%82%B9%E7%BD%AA%E3%80%91%E6%B3%95%E4%BA%BA%E8%A8%B4%E6%B1%82%E7%94%BB%E5%83%8F_%E3%82%B9%E3%83%9A%E3%82%B7%E3%83%A3%E3%83%AB%E3%82%B9%E3%83%86%E3%83%A9%E3%82%BB%E3%83%83%E3%83%88_1600px_%E3%82%B9%E3%83%9A%E3%82%B7%E3%83%A3%E3%83%AB%E3%82%B9%E3%83%86%E3%83%A9%E3%82%BB%E3%83%83%E3%83%88-2.png?resize=1140%2C1140&ssl=1'],
     note: '57mm 徽章 3 個（新繪）、Q 版徽章 7 個、Q 版立牌鑰匙扣 7 個、B3 布海報、A4 資料夾 ＋ ステラセット。'
    },
    {
     name: 'ステラセット ／ 無償特典',
     images: [
      wp + '2026/10/%E3%80%90%E3%82%A2%E3%82%B9%E7%BD%AA%E3%80%91%E6%B3%95%E4%BA%BA%E8%A8%B4%E6%B1%82%E7%94%BB%E5%83%8F_%E3%82%B9%E3%83%86%E3%83%A9%E3%83%AF%E3%83%BC%E3%82%B9_1600px_%E3%82%B9%E3%83%86%E3%83%A9%E3%82%BB%E3%83%83%E3%83%88-1-1.png?resize=1140%2C1140&ssl=1',
      wp + '2026/10/%E3%80%90%E3%82%A2%E3%82%B9%E7%BD%AA%E3%80%91%E6%B3%95%E4%BA%BA%E8%A8%B4%E6%B1%82%E7%94%BB%E5%83%8F_%E3%82%B9%E3%83%86%E3%83%A9%E3%83%AF%E3%83%BC%E3%82%B9_1600px_%E7%84%A1%E5%84%9F%E7%89%B9%E5%85%B8.png?resize=1140%2C1140&ssl=1'
     ],
     note: '特典 CD《Sweet Memories & Cold Reality》（ユアン・ロレンツォ・ルイス）、特典小冊子、角色留言 L 判相卡 6 枚（無償特典亦附此相卡）。'
    },
    {
     name: '早期預約特典 ／ 通販限定 ／ 早期預約 Fair',
     images: [
      wp + '2026/10/%E3%80%90%E3%82%A2%E3%82%B9%E7%BD%AA%E3%80%91%E6%B3%95%E4%BA%BA%E8%A8%B4%E6%B1%82%E7%94%BB%E5%83%8F_%E3%82%B9%E3%83%86%E3%83%A9%E3%83%AF%E3%83%BC%E3%82%B9_1600px_%E6%97%A9%E6%9C%9F%E4%BA%88%E7%B4%84%E7%89%B9%E5%85%B8-1.png?resize=1140%2C1140&ssl=1',
      wp + '2026/10/%E3%80%90%E3%82%A2%E3%82%B9%E7%BD%AA%E3%80%91%E6%B3%95%E4%BA%BA%E8%A8%B4%E6%B1%82%E7%94%BB%E5%83%8F_%E3%82%B9%E3%83%86%E3%83%A9%E3%83%AF%E3%83%BC%E3%82%B9_1600px_%E9%80%9A%E8%B2%A9%E9%99%90%E5%AE%9A-1.png?resize=1140%2C1140&ssl=1',
      wp + '2026/10/%E3%80%90%E3%82%A2%E3%82%B9%E7%BD%AA%E3%80%91%E6%B3%95%E4%BA%BA%E8%A8%B4%E6%B1%82%E7%94%BB%E5%83%8F_%E3%82%B9%E3%83%86%E3%83%A9%E3%83%AF%E3%83%BC%E3%82%B9_1600px_%E6%97%A9%E6%9C%9F%E4%BA%88%E7%B4%84%E3%83%95%E3%82%A7%E3%82%A2-1.png?resize=1140%2C1140&ssl=1'
     ],
     note: '早期預約相卡、通販限定角丸長方形徽章（限スペシャル／キャラ別套組），以及可選圖案的角色留言徽章。'
    }
   ]
  },
  {
   name: 'Team Store（ティームストア）',
   original: 'ティームストア',
   links: [{url: 'https://team-ec.jp/astraea', label: '前往 Team Store 預約'}],
   sets: [
    {
     name: 'キャラ別豪華版 ／ 特裝版',
     images: [
      wp + '2026/10/%E3%80%90%E3%82%A2%E3%82%B9%E7%BD%AA%E3%80%91%E6%B3%95%E4%BA%BA%E8%A8%B4%E6%B1%82%E7%94%BB%E5%83%8F_%E3%83%86%E3%82%A3%E3%83%BC%E3%83%A0_1600px_%E3%82%AD%E3%83%A3%E3%83%A9%E5%88%A5%E8%B1%AA%E8%8F%AF%E7%89%88.png?resize=1140%2C1140&ssl=1',
      wp + '2026/10/%E3%80%90%E3%82%A2%E3%82%B9%E7%BD%AA%E3%80%91%E6%B3%95%E4%BA%BA%E8%A8%B4%E6%B1%82%E7%94%BB%E5%83%8F_%E3%83%86%E3%82%A3%E3%83%BC%E3%83%A0_1600px_%E3%83%86%E3%82%A3%E3%83%BC%E3%83%A0%E7%89%B9%E8%A3%85%E7%89%88-1.png?resize=1140%2C1140&ssl=1'
     ],
     note: '豪華版附任選掛布 1 張（アクセル／ユアン／リアム）＋ 壓克力立牌 3 種、徽章 3 種、拍立得風小卡 3 種、廣播劇序號《The Friendly Eleven\'s Investigation!》。'
    },
    {
     name: '無償特典 ／ 早期預約特典',
     images: [
      wp + '2026/10/%E3%80%90%E3%82%A2%E3%82%B9%E7%BD%AA%E3%80%91%E6%B3%95%E4%BA%BA%E8%A8%B4%E6%B1%82%E7%94%BB%E5%83%8F_%E3%83%86%E3%82%A3%E3%83%BC%E3%83%A0_1600px_%E7%84%A1%E5%84%9F%E7%89%B9%E5%85%B8.png?resize=1140%2C1140&ssl=1',
      wp + '2026/10/%E3%80%90%E3%82%A2%E3%82%B9%E7%BD%AA%E3%80%91%E6%B3%95%E4%BA%BA%E8%A8%B4%E6%B1%82%E7%94%BB%E5%83%8F_%E3%83%86%E3%82%A3%E3%83%BC%E3%83%A0_1600px_%E6%97%A9%E6%9C%9F%E4%BA%88%E7%B4%84%E7%89%B9%E5%85%B8.png?resize=1140%2C1140&ssl=1'
     ],
     note: '無償特典：廣播劇序號；早期預約特典：相卡 3 種套裝。'
    }
   ]
  },
  {
   name: 'ebten（エビテン）',
   original: 'エビテン',
   links: [{url: 'https://store.kadokawa.co.jp/shop/goods/search.aspx?search=x&keyword=%E3%82%A2%E3%82%B9%E3%83%88%E3%83%A9%E3%82%A4%E3%82%A2%E3%81%AE%E7%BD%AA%E5%92%8E&search=search', label: '前往 ebten 預約'}],
   sets: [{
    name: 'ebtenDX パック',
    images: [wp + '2026/10/%E3%80%90%E3%82%A2%E3%82%B9%E7%BD%AA%E3%80%91%E6%B3%95%E4%BA%BA%E8%A8%B4%E6%B1%82%E7%94%BB%E5%83%8F_%E3%82%A8%E3%83%93%E3%83%86%E3%83%B3_1600px_%E3%82%BB%E3%83%83%E3%83%88.png?resize=1140%2C1140&ssl=1'],
    note: '壓克力卡 6 種、角色留言 2L 判相卡 6 種、GFPA 徽章風證件卡套、A5 插畫卡。'
   }]
  },
  {
   name: 'WonderGOO',
   original: 'WonderGOO',
   links: [{url: 'https://shinseidowondergoo.com/search?type=product&options%5Bprefix%5D=last&options%5Bunavailable_products%5D=last&q=%E3%82%A2%E3%82%B9%E3%83%88%E3%83%A9%E3%82%A4%E3%82%A2%E3%81%AE%E7%BD%AA%E5%92%8E', label: '前往 WonderGOO 預約'}],
   sets: [{
    name: 'WonderGOO 限定セット',
    images: [wp + '2026/10/%E3%80%90%E3%82%A2%E3%82%B9%E7%BD%AA%E3%80%91%E6%B3%95%E4%BA%BA%E8%A8%B4%E6%B1%82%E7%94%BB%E5%83%8F_04_WonderGOO_1600px_%E3%82%BB%E3%83%83%E3%83%88%EF%BC%91.png?resize=1140%2C1140&ssl=1'],
    note: '留言卡 6 種、徽章 6 種、小冊子、相卡 6 種。'
   }]
  },
  {
   name: 'アリスNET',
   original: 'アリスNET',
   links: [{url: 'https://alicenet-girl.com/view/search?search_keyword=%A5%A2%A5%B9%A5%C8%A5%E9%A5%A4%A5%A2%A4%CE%BA%E1%D2%EB', label: '前往 アリスNET 預約'}],
   sets: [{
    name: 'アリスNET 特典',
    images: [wp + '2026/10/%E3%80%90%E3%82%A2%E3%82%B9%E7%BD%AA%E3%80%91%E6%B3%95%E4%BA%BA%E8%A8%B4%E6%B1%82%E7%94%BB%E5%83%8F_%E3%82%A2%E3%83%AA%E3%82%B9NET_1600px_%E3%82%BB%E3%83%83%E3%83%88.png?resize=1140%2C1140&ssl=1'],
    note: 'しまだまるめ新繪 Q 版壓克力立牌套組、附新寫留言相卡套組。'
   }]
  },
  {
   name: 'AmiAmi（あみあみ）',
   original: 'あみあみ',
   links: [{url: 'https://slist.amiami.jp/top/search/list?s_keywords=%E3%82%A2%E3%82%B9%E3%83%88%E3%83%A9%E3%82%A4%E3%82%A2%E3%81%AE%E7%BD%AA%E5%92%8E', label: '前往 AmiAmi 預約'}],
   sets: [{
    name: 'あみあみ有償特典',
    images: [wp + '2026/10/%E3%80%90%E3%82%A2%E3%82%B9%E7%BD%AA%E3%80%91%E6%B3%95%E4%BA%BA%E8%A8%B4%E6%B1%82%E7%94%BB%E5%83%8F_%E3%81%82%E3%81%BF%E3%81%82%E3%81%BF_1600px_1015%E4%BF%AE%E6%AD%A3_%E3%82%BB%E3%83%83%E3%83%88%EF%BC%91.png?resize=1140%2C1140&ssl=1'],
    note: '徽章 7 種套組、新寫短篇 SS 紙。'
   }]
  },
  {
   name: 'Amazon.co.jp',
   original: 'amazon.co.jp',
   links: [{url: 'https://www.amazon.co.jp/s?k=%E3%82%A2%E3%82%B9%E3%83%88%E3%83%A9%E3%82%A4%E3%82%A2%E3%81%AE%E7%BD%AA%E5%92%8E', label: '前往 Amazon.co.jp 預約'}],
   sets: [{
    name: 'amazon.co.jp 特典',
    images: [wp + '2026/10/%E3%80%90%E3%82%A2%E3%82%B9%E7%BD%AA%E3%80%91%E6%B3%95%E4%BA%BA%E8%A8%B4%E6%B1%82%E7%94%BB%E5%83%8F_amazon_1600px-1.png?resize=1140%2C1140&ssl=1'],
    note: 'ウエハラ蜂新繪通常版封面圖 L 判相卡。'
   }]
  },
  {
   name: '樂天 Books（楽天ブックス）',
   original: '楽天ブックス',
   links: [{url: 'https://books.rakuten.co.jp/search?sitem=%E3%82%A2%E3%82%B9%E3%83%88%E3%83%A9%E3%82%A4%E3%82%A2%E3%81%AE%E7%BD%AA%E5%92%8E&g=000', label: '前往樂天 Books 預約'}],
   sets: [{
    name: '楽天ブックス特典',
    images: [wp + '2026/10/%E3%80%90%E3%82%A2%E3%82%B9%E7%BD%AA%E3%80%91%E6%B3%95%E4%BA%BA%E8%A8%B4%E6%B1%82%E7%94%BB%E5%83%8F_%E6%A5%BD%E5%A4%A9%E7%89%B9%E5%85%B8_1600px.png?resize=1140%2C1140&ssl=1'],
    note: '壓克力立牌。'
   }]
  },
  {
   name: 'びっく宝島',
   original: 'びっく宝島',
   links: [{url: 'https://beak-takarajima.celosia.co.jp/smartphone/list.html?search_key=%A5%A2%A5%B9%A5%C8%A5%E9%A5%A4%A5%A2%A4%CE%BA%E1%D2%EB', label: '前往 びっく宝島 預約'}],
   sets: [
    {
     name: '特裝版特典 ／ 通常版特典',
     images: [
      wp + '2026/10/%E3%80%90%E3%82%A2%E3%82%B9%E7%BD%AA%E3%80%91%E6%B3%95%E4%BA%BA%E8%A8%B4%E6%B1%82%E7%94%BB%E5%83%8F_%E3%81%B3%E3%81%A3%E3%81%8F%E5%AE%9D%E5%B3%B6_1600px_%E3%81%B3%E3%81%A3%E3%81%8F%E5%AE%9D%E5%B3%B6%E7%89%B9%E5%85%B8%EF%BC%88%E7%89%B9%E8%A3%85%E7%89%88%EF%BC%89.png?resize=1140%2C1140&ssl=1',
      wp + '2026/10/%E3%80%90%E3%82%A2%E3%82%B9%E7%BD%AA%E3%80%91%E6%B3%95%E4%BA%BA%E8%A8%B4%E6%B1%82%E7%94%BB%E5%83%8F_%E3%81%B3%E3%81%A3%E3%81%8F%E5%AE%9D%E5%B3%B6_1600px_%E3%81%B3%E3%81%A3%E3%81%8F%E5%AE%9D%E5%B3%B6%E7%89%B9%E5%85%B8%EF%BC%88%E9%80%9A%E5%B8%B8%E7%89%88%EF%BC%89.png?resize=1140%2C1140&ssl=1'
     ],
     note: '特裝版附透明明信片＋徽章；通常版附徽章套組。'
    }
   ]
  },
  {
   name: 'Neowing（ネオ・ウィング）',
   original: 'ネオ・ウィング',
   links: [{url: 'https://www.neowing.co.jp/searchuni?term.media_format=&q=%E3%82%A2%E3%82%B9%E3%83%88%E3%83%A9%E3%82%A4%E3%82%A2%E3%81%AE%E7%BD%AA%E5%92%8E', label: '前往 Neowing 預約'}],
   sets: [{
    name: 'ネオ・ウィング特典',
    images: [wp + '2026/10/%E3%80%90%E3%82%A2%E3%82%B9%E7%BD%AA%E3%80%91%E6%B3%95%E4%BA%BA%E8%A8%B4%E6%B1%82%E7%94%BB%E5%83%8F_%E3%83%8D%E3%82%AA%E3%82%A6%E3%82%A3%E3%83%B3%E3%82%B0_1600px.png?resize=1140%2C1140&ssl=1'],
    note: '書籤 6 枚套組。'
   }]
  }
 ];

 return {
  work: {
   name: '阿斯特赖亚的罪咎',
   original: 'アストライアの罪咎 - Sin of Astraea -',
   platform: 'NINTENDO SWITCH　/　MintLip+',
   hero: "art/hero-1.webp",
   logo: "art/logo-2.webp",
   date: '2027.03.25',
   dateNote: '日版发售 · 繁中版 2027 年预定',
   links: [
    ['日版官网', site],
    ['官方 X', 'https://x.com/Astraea_MLP'],
    ['繁中版公告', site + '2026/10/19/localize/']
   ],
   footer: [
    ['官方 X', 'https://x.com/Astraea_MLP'],
    ['日版官网', site],
    ['製品情報', site + 'product/']
   ],
   castSource: ['官网角色介绍', site + 'character/'],
   news: true,
   inlineStory: true,
   motion: 'float',
   gallerySpeed: 24
  },
  characters: profiles.map(p => ({
   ...p,
   original: p.name,
   crest: p.bgArt
  })),
  gallery,
  defaultSpeaker: 'レベッカ',
  editions,
  shops,
  shopBase: site + 'product/',
  shopSource: site + 'product/'
 };
})();
