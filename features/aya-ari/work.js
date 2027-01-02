window.AYA_DATA = (() => {
 const site = 'https://www.otomate.jp/aya-ari/';
 const ch = site + 'img/chara/';
 const gal = site + 'img/gallery/';
 const prod = site + 'img/product/';
 const shopImg = site + 'img/product/shop/';

 return {
  site,
  work: {
   name: '絢しき灯幻鏡のアリアス',
   ruby: 'あやしきとうげんきょうのありあす',
   hero: 'art/hero.webp',
   logo: 'art/logo.webp',
   date: '2027.05.27',
   dateNote: 'Nintendo Switch / Lite 發售預定',
   links: [
    ['日版官網', site],
    ['官方 X', 'https://x.com/aya_ari_otomate'],
    ['OP 影片', 'https://youtu.be/NbiIOrMsACE'],
    ['製品情報', site + 'product/']
   ]
  },
  staff: [
   ['劇本', '片桐 由摩'],
   ['角色設計', '清白 かりん'],
   ['總監', '悠瀬 あきら'],
   ['製作人', '寺嶋 桃子'],
   ['主題曲', '「相響む-aitoyomu-」／ココシマナオト'],
   ['發售元', 'Idea Factory（Otomate）']
  ],
  story: [
   {
    ja: 'ある雪の夜。',
    zh: '某個下雪的夜晚。'
   },
   {
    ja: '村が虚異と呼ばれる化け物に襲われ、絶体絶命の危機に陥った貴女と弟を助けてくれたのは、一人の白皙の青年。',
    zh: '村莊遭到名為「虛異」的怪物襲擊，拯救了陷入絕境的妳與弟弟的，是一名白皙的青年。'
   },
   {
    ja: '彼の導きで弟の治療のため身を寄せることになったのは、人の【秘密】を求めるという神・ミカガミサマが守護する美しき常春の地、≪天鏡の里≫。',
    zh: '在他的引導下，為了治療弟弟而前去棲身的，是由渴求人類【秘密】的神明「御鏡大人（ミカガミサマ）」所守護的美麗常春之地——≪天鏡之里≫。'
   },
   {
    ja: '奇しくもこの里では、数十年に一度の大祭≪鏡華祭≫が迫っていた。そしてその鏡華祭には、ミカガミサマに仕え、里の繁栄と安寧を祈る≪采女≫が必要不可欠だった。',
    zh: '巧合的是，這座里村正迎來數十年一度的大祭≪鏡華祭≫。而在這場鏡華祭之中，侍奉御鏡大人、祈願里村繁榮與安寧的≪采女≫是不可或缺的存在。'
   },
   {
    quote: true,
    ja: '「鏡華祭まで、どうか病に倒れた采女様の身代わりを務めてほしい」',
    zh: '「直到鏡華祭為止，請務必替病倒的采女大人擔任替身。」'
   },
   {
    ja: 'そう乞われた貴女は、恩返しのため采女を演じる覚悟を決めるが……',
    zh: '受到如此懇求的妳，為了報恩而下定決心扮演采女，然而……'
   },
   {
    ja: '秘密を求める美しくも虚ろな里で紡がれる、和風アリス×感応叙情ファンタジー。',
    zh: '在渴求秘密、美麗卻又虛幻的里村之中編織而成的，和風愛麗絲 × 感應敘情奇幻物語。'
   }
  ],
  characters: [
   {
    id: 'asaki',
    name: '朝葵',
    ruby: 'あさき（※可更改姓名）',
    motif: 'アリス',
    motifCn: '愛麗絲',
    catchJa: '身代わりの村娘',
    catchZh: '充當替身的村姑',
    voice: '無',
    age: '18歲',
    role: '主人公 · 壽壽乃村出身',
    quoteJa: '',
    quoteZh: '',
    bio: '出身於天鏡之里附近的壽壽乃村。雖然對謎團重重的天鏡之里感到不安，但因身負被從虛異手中搭救的恩情，決意積極地擔任采女的替身。',
    tint: '#9b74c9',
    art: 'art/portrait-0.webp',
    fallback: ''
   },
   {
    id: 'tokihaya',
    name: '刻颯',
    ruby: 'ときはや',
    motif: '白兎',
    motifCn: '白兔',
    catchJa: '清麗たる白皙の導き手',
    catchZh: '清麗的白皙引路人',
    voice: '石川 界人',
    age: '20歲',
    role: '【巫冠】一族 · 茨守・守頭',
    quoteJa: '「では、そろそろ参りましょうか。采女様」',
    quoteZh: '「那麼，差不多該動身了吧。采女大人。」',
    bio: '掌管整個里村的【巫冠】一族青年，既是兼任里長的宮司之孫，也是當代采女的兄長。同時亦是負責護衛采女的「茨守」之守頭。品行方正、無論何事都堪稱完美，但其實那只是虛假的外表，在親近之人面前會展露出真實的一面。',
    tint: '#38c6bf',
    art: 'art/portrait-1.webp',
    fallback: 'https://prcdn.freetls.fastly.net/release_image/80401/1130/80401-1130-8107f59e83bcd4d52617cd0b8b60b7c9-1158x1500.jpg?width=1950&height=1350&quality=85%2C65&format=jpeg&auto=webp&fit=bounds&bg-color=fff'
   },
   {
    id: 'nei',
    name: '子以',
    ruby: 'ねい',
    motif: '眠り鼠',
    motifCn: '睡鼠',
    catchJa: '気さくな不眠症パリピ',
    catchZh: '平易近人的失眠症派對咖',
    voice: '江口 拓也',
    age: '21歲',
    role: '【財冠】所屬 · 茨守',
    quoteJa: '「采女様にはなかなか会えないって聞いてたから、めっちゃ驚いた」',
    quoteZh: '「聽說采女大人平常很難見到面，所以我超驚訝的。」',
    bio: '在里中隸屬於【財冠】的青年，也是茨守中的氣氛製造者。擅長釣魚與心算，對待任何人都抱持著爽朗隨和的態度。有失眠的傾向，眼下總是掛著黑眼圈。',
    tint: '#4a7bd0',
    art: 'art/portrait-2.webp',
    fallback: 'https://prcdn.freetls.fastly.net/release_image/80401/1130/80401-1130-c776d2418287a8a14d7a8d32250cc3aa-1158x1500.jpg?width=1950&height=1350&quality=85%2C65&format=jpeg&auto=webp&fit=bounds&bg-color=fff'
   },
   {
    id: 'shaga',
    name: '赦牙',
    ruby: 'しゃが',
    motif: 'ライオン',
    motifCn: '獅子',
    catchJa: '孤独を飼う寡黙な青年',
    catchZh: '豢養孤獨的寡言青年',
    voice: '古川 慎',
    age: '18歲',
    role: '【識冠】所屬 · 茨守',
    quoteJa: '「どうして俺についてきた？　お喋りの相手には相応しくないと思うが」',
    quoteZh: '「為什麼要跟著我？我想自己並不適合當妳聊天的對象。」',
    bio: '在里中隸屬於【識冠】的寡言青年。由於性格認真且內斂低調，在行事自由奔放的茨守成員之中，也時常有辛苦操勞的時刻。擅長木工活，經常承接里中屋舍與家具的修繕工作。',
    tint: '#d6526e',
    art: 'art/portrait-3.webp',
    fallback: ''
   },
   {
    id: 'touri',
    name: '透璃',
    ruby: 'とうり',
    motif: 'チェシャ猫',
    motifCn: '柴郡貓',
    catchJa: '奔放な年下ペシミスト',
    catchZh: '奔放的年下悲觀主義者',
    voice: '小林 千晃',
    age: '17歲',
    role: '【財冠】所屬 · 茨守',
    quoteJa: '「ごめーん！　これでも友好を深めてるつもりだったんだ、許して、うねちゃん」',
    quoteZh: '「抱歉啦！我這也算是想和妳增進感情呢，原諒我嘛，小采女。」',
    bio: '在里中隸屬於【財冠】的青年。是個會用略顯虛偽的笑容把周圍人玩弄於股掌之間的年下少年，最喜歡時尚打扮與點心。過去曾做過雜技藝人，身手相當輕盈敏捷。',
    tint: '#e072ae',
    art: 'art/portrait-4.webp',
    fallback: ''
   },
   {
    id: 'itsuha',
    name: '斎葉',
    ruby: 'いつは',
    motif: '帽子屋',
    motifCn: '帽匠',
    catchJa: '業に蝕まれる正義論者',
    catchZh: '受業障侵蝕的正義論者',
    voice: '土岐 隼一',
    age: '23歲',
    role: '【識冠】所屬 · 茨守',
    quoteJa: '「そんな顔しないで、采女様。貴女を責めるつもりは全くないんだ」',
    quoteZh: '「別露出那樣的表情，采女大人。我完全沒有責怪妳的意思。」',
    bio: '在主人公來到天鏡之里的隔天，接受【秘燈之儀】而成為【識冠】的青年。隱瞞了「虛祓師」的身份來到里中。興趣是蒐集茶葉與泡茶。',
    tint: '#249f88',
    art: 'art/portrait-5.webp',
    fallback: 'https://prcdn.freetls.fastly.net/release_image/80401/1130/80401-1130-587b300f9bd81d3a9742c51a8572a027-1158x1500.jpg?width=1950&height=1350&quality=85%2C65&format=jpeg&auto=webp&fit=bounds&bg-color=fff'
   }
  ],
  gallery: [
   {
    id: 'cg0',
    title: '刻颯',
    image: 'art/cg-0.webp',
    thumbnail: gal + '0_thum.jpg',
    source: site + 'gallery/#gallery0',
    lines: [
     {"speaker": "神祕青年", "zh": "「別碰她……──！！」"},
     {"speaker": "虚異", "zh": "「咕嗚嗚嗚──！！」"},
     {"speaker": "神祕青年", "zh": "「來晚了，非常抱歉。」"},
     {"speaker": "朝葵（主人公）", "zh": "（咦……！）"},
     {"speaker": "刻颯", "zh": "「我是天鏡之里的刻颯，為追捕虛異而來。」"},
     {"speaker": "朝葵（主人公）", "zh": "「那個……！我弟弟，請救救……我弟弟……！」"},
     {"speaker": "刻颯", "zh": "「請放心，您的弟弟也已由同伴救下了。我們就此一同前往里內吧。」"},
     {"speaker": "朝葵（主人公）", "zh": "「……里？」"},
     {"speaker": "刻颯", "zh": "「虛異造成的傷勢刻不容緩。稍後會向您詳細說明，能否請您先相信我呢？」"},
     {"speaker": "刻颯", "zh": "「無論發生什麼事，我都會保護妳的。」"}
    ]
   },
   {
    id: 'cg1',
    title: '子以',
    image: 'art/cg-1.webp',
    thumbnail: gal + '1_thum.jpg',
    source: site + 'gallery/#gallery1',
    lines: [
     {"speaker": "子以", "zh": "「別這麼擔心，男人嘛，全都是可愛女孩子的僕人啊。」"},
     {"speaker": "朝葵（主人公）", "zh": "「……！？」"},
     {"speaker": "子以", "zh": "「之前發生了各種事一直沒機會說，我告訴妳我來到里內的理由吧。」"},
     {"speaker": "朝葵（主人公）", "zh": "「子以？那個……」"},
     {"speaker": "子以", "zh": "「其實呢，我是為了見妳才來到這裡的。」"},
     {"speaker": "朝葵（主人公）", "zh": "（……子以？）"},
     {"speaker": "子以", "zh": "「雖然傳聞說妳是美得不似凡人的絕世美女，但卻完全沒有難以親近的感覺，」"},
     {"speaker": "子以", "zh": "「而且還替我們擔心，說什麼會砍頭根本全是騙人的。」"},
     {"speaker": "朝葵（主人公）", "zh": "（雖然我本來就隱約察覺到他的性格了……）"},
     {"speaker": "", "zh": "身為一個在相親時被趕回來的人，聽他這麼說反而讓我覺得很不好意思。"},
     {"speaker": "朝葵（主人公）", "zh": "（不，可是被稱讚的並不是朝葵，而是颯季大人。）"},
     {"speaker": "朝葵（主人公）", "zh": "（也沒人教過我這種時候該怎麼應對才好……）"},
     {"speaker": "子以", "zh": "「所以，要不要跟我交往？不如說，讓我當妳丈夫怎麼樣？」"},
     {"speaker": "朝葵（主人公）", "zh": "「…………………………什麼？」"}
    ]
   },
   {
    id: 'cg2',
    title: '赦牙',
    image: 'art/cg-2.webp',
    thumbnail: gal + '2_thum.jpg',
    source: site + 'gallery/#gallery2',
    lines: [
     {"speaker": "赦牙", "zh": "「我遇見了……一個比什麼都想珍惜、想替她實現所有願望的女人。」"},
     {"speaker": "", "zh": "聽見那道嗓音，我的體溫隨之升高。彷彿一瞬間，世界的色彩都改變了。"},
     {"speaker": "赦牙", "zh": "「而膽小又愚蠢的我，便開始這麼想了。」"},
     {"speaker": "赦牙", "zh": "「乾脆就這樣一直被關在里內，或許反而更幸福吧。」"},
     {"speaker": "", "zh": "我想像著。與他一同被囚禁在這座里內，直到腐朽殆盡的未來。"}
    ]
   },
   {
    id: 'cg3',
    title: '透璃',
    image: 'art/cg-3.webp',
    thumbnail: gal + '3_thum.jpg',
    source: site + 'gallery/#gallery3',
    lines: [
     {"speaker": "朝葵（主人公）", "zh": "「接下來換我了呢。這次我會小心不弄掉的。」"},
     {"speaker": "", "zh": "當我伸出手指的──那一刻。"},
     {"speaker": "朝葵（主人公）", "zh": "「……唔。」"},
     {"speaker": "", "zh": "看起來並不是我弄錯了。證據就是，他正目不轉睛地凝視著我。"},
     {"speaker": "朝葵（主人公）", "zh": "「……透璃？」"},
     {"speaker": "透璃", "zh": "「如果妳要離開這座里，是一個人嗎？」"},
     {"speaker": "朝葵（主人公）", "zh": "「……里？」"},
     {"speaker": "透璃", "zh": "「妳那個弟弟會留下來嗎？他看起來挺喜歡這裡的。」"},
     {"speaker": "", "zh": "他一如往常地突如其來。但他的眼神卻直率得令人發毛，看著看著彷彿就要被吸進去一般。"}
    ]
   },
   {
    id: 'cg4',
    title: '斎葉',
    image: 'art/cg-4.webp',
    thumbnail: gal + '4_thum.jpg',
    source: site + 'gallery/#gallery4',
    lines: [
     {"speaker": "", "zh": "那人從懷中取出一張紙，朝御鏡大人的火焰一舉──"},
     {"speaker": "朝葵（主人公）", "zh": "「……！？」"},
     {"speaker": "", "zh": "我差點驚呼出聲，好不容易才硬生生吞了回去。火焰化為鮮豔的綠色，纏繞上了他的身體。"},
     {"speaker": "斎葉", "zh": "「御鏡大人！吾名為斎葉！請收下我的【秘密】！並賜予我居住於此里的許可！」"},
     {"speaker": "", "zh": "彷彿在回應他的聲音般，火焰燃燒得更加猛烈。"},
     {"speaker": "朝葵（主人公）", "zh": "（騙人的吧……！不，雖然我原本以為無論發生什麼事都能接受了……）"},
     {"speaker": "朝葵（主人公）", "zh": "（不會燙嗎？不會被燒傷嗎？）"},
     {"speaker": "", "zh": "就在我眼前，那道火焰如纏繞般蔓延至他的全身──"}
    ]
   }
  ],
  editions: [
   {
    title: '通常版 ／ 下載版',
    price: '¥8,580（含稅）',
    image: prod + 'jacket_nomal.png',
    desc: '清白かりん繪製通常版封面插圖（刻颯＆朝葵）。Nintendo Switch / Switch Lite 對應，預定 2027 年 5 月 27 日發售。'
   },
   {
    title: '特裝版',
    price: '¥10,780（含稅）',
    image: 'https://store.kadokawa.co.jp/img/goods/5/7015027052701.jpg',
    desc: '同捆：① 特典小冊子（5 位攻略對象幸福結局後個別新寫短篇故事等）② 淚虹石閃耀相卡 5 張組 ③ 燈幻鏡透明藝術卡 ④ 廣播劇＆迷你原聲帶 CD（座談會廣播劇《ネタバレ尽くし！ 茨守達が語る絢アリ座談会！》＋主題曲《相響む-aitoyomu-》＆片尾曲完整版＋部分 BGM）。'
   },
   {
    title: '預約特典（實體版 ／ DL 版）',
    price: '早期預約附贈',
    image: prod + 'package.png',
    desc: '插畫卡＋數位語音劇《助けてくれた娘をみんなで溺愛！？ 絢アリ流鶴の恩返し》（刻颯・子以・赦牙・透璃・斎葉出演；下載期限至 2027/08/25 23:59）。下載版於 2027/05/26 23:59 前預購亦附贈相同數位語音劇。'
   }
  ],
  shops: [
   {
    name: 'Animate（アニメイト）',
    set: 'Animate 限定套組 ／ 數位限定套組',
    image: shopImg + 'animate_2.jpg',
    note: '店鋪特典：語音劇串流碼卡《特製七味を召し上がれ！ 復讐は甘い香り》（刻颯・赦牙・透璃）＋相卡。限定套組追加：新繪插畫封面限定小冊子（子以・透璃・斎葉）、新錄語音劇串流《采女様ファンクラブ主催、夢とロマンのお茶会計画》、新繪 B2 多用途掛布、徽章 3 枚組、迷你相卡 3 枚組。',
    url: site + 'product/?page=1'
   },
   {
    name: 'Stella Worth（ステラワース）',
    set: 'Special Stella Set ／ Stella Set',
    image: shopImg + 'stela_7.jpg',
    note: '店鋪特典：廣播劇 CD《幸せの赤い手巾～里の最新モードは愛によって作られる～》（刻颯・子以・赦牙）。Special Stella Set 追加：新錄廣播劇 CD《彼女の好みをリサーチ！ 愛を深める努力は厭いません！》、特別特典小冊子（新繪封面：刻颯・赦牙・主人公／SS 主題「雨」）、Q 版徽章 6 枚、Q 版立牌鑰匙圈 6 個、新繪徽章 3 枚、B3 布海報、A4 資料夾。早期預約（2027/04/18 止）：相卡。',
    url: site + 'product/?page=1'
   },
   {
    name: 'ebten（カドスト）',
    set: 'ebtenDX Pack',
    image: 'https://store.kadokawa.co.jp/img/usr/ebten/p2/270527_arias_dx/01arias.jpg',
    note: '店鋪特典廣播劇 CD《Drink Me! いつもと違う僕達を貴女に……》（刻颯・透璃・斎葉）＋57mm 徽章 5 種組＋透明卡片 5 種組。',
    url: 'https://store.kadokawa.co.jp/shop/g/g7015027052701/'
   },
   {
    name: 'Bic Camera・Animega × Sofmap',
    set: '限定套組',
    image: '',
    note: '廣播劇 CD《今日は闇鍋！ ～禁断の味覚に溺れる男達～》（子以・赦牙・斎葉）＋心形徽章 5 枚組。',
    url: site + 'product/?page=1'
   },
   {
    name: 'AmiAmi',
    set: 'AmiAmi Pack',
    image: 'https://img.amiami.jp/images/product/main/264/GAME-0035538.jpg',
    note: '新寫 SS 單頁《君の一番でありたい》＋57mm 徽章 6 種組。',
    url: site + 'product/?page=1'
   },
   {
    name: 'GAMECITY',
    set: 'GAMECITY 豪華套組',
    image: 'https://shop.gamecity.ne.jp/goods-img/2026/5/306996604301800_680.jpg?_2612021021_',
    note: '新寫留言卡 5 枚組＋壓克力卡片 6 枚組＋明信片 6 枚組。',
    url: site + 'product/?page=1'
   },
   {
    name: 'WonderGOO',
    set: 'WonderGOO 原創限定套組 ／ 軟萌徽章套組',
    image: '',
    note: '徽章 6 種＋壓克力立牌 6 種＋相卡 6 種（軟萌徽章套組另加ぷにぷに徽章 6 種）。',
    url: site + 'product/?page=1'
   },
   {
    name: 'アリスNET',
    set: 'AliceNET Special Set',
    image: '',
    note: '新繪 Q 版壓克力立牌 6 種＋新寫 SS 單頁 5 枚＋新寫留言相卡 5 枚。早期預約（2027/05/13 止）：新繪 Q 版方形相卡 6 枚。',
    url: site + 'product/?page=1'
   }
  ],
  fallbackNews: [
   {
    id: 'aya-ari-20261223-op',
    date: '2026-12-23',
    source: '官网',
    title: '【OP 公開】片頭動畫公開，主題曲《相響む-aitoyomu-》＆副角色陣容解禁',
    text: '公開由ココシマナオト演唱主題曲《相響む-aitoyomu-》的片頭動畫，同時首度揭曉副角色視覺圖與聲優陣容。',
    url: 'https://youtu.be/NbiIOrMsACE'
   },
   {
    id: 'aya-ari-20261203-release',
    date: '2026-12-03',
    source: '官网',
    title: '【發售日確定】2027 年 5 月 27 日發售並開啟預約，特裝版與各店鋪特典全面公開',
    text: '確定於 2027 年 5 月 27 日登陸 Nintendo Switch，通常版・DL 版 ¥8,580（含稅）、特裝版 ¥10,780（含稅）。',
    url: 'https://www.otomate.jp/aya-ari/product/'
   },
   {
    id: 'aya-ari-20261202-connect',
    date: '2026-12-02',
    source: '其他',
    title: '【情報節目】《Otomate Connect #05》公開本作最新資訊與主視覺',
    text: '於官方節目《オトメイト コネクト #05》中公開發售情報、特裝版內容與片頭影像預告。',
    url: 'https://www.otomate.jp/aya-ari/'
   },
   {
    id: 'aya-ari-20260913-cast',
    date: '2026-09-13',
    source: '官网',
    title: '【聲優發表】Otomate Party 2026 公開 5 位攻略角色立繪與主演聲優',
    text: '發表刻颯（石川界人）、子以（江口拓也）、赦牙（古川慎）、透璃（小林千晃）、斎葉（土岐隼一）聲優陣容及發表影片。',
    url: 'https://youtu.be/ByROu0wXMi8'
   },
   {
    id: 'aya-ari-20260215-announce',
    date: '2026-02-15',
    source: '官网',
    title: '【新作發表】《Dessert de Otomate 2026》正式公開完全新作《絢しき灯幻鏡のアリアス》',
    text: '片桐由摩（劇本）× 清白かりん（角色設計）聯手打造的和風愛麗絲 × 感應敘情奇幻戀愛 ADV 正式公開前導影片。',
    url: 'https://youtu.be/lsKWAvXFoZI'
   }
  ]
 };
})();
