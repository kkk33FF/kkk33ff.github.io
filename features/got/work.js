const featureData = (() => {
 const site = 'https://mu-game.net/got/';
 const ch = site + 'image/contents/character/';
 const gal = site + 'image/contents/gallery/';
 const prod = site + 'image/contents/product/';
 const bonus = site + 'image/contents/shopbonus/';

 const profiles = [
  {
   id: 'philia',
   name: 'フィリア・カートナー',
   cn: '菲莉亞・卡特納（※可改名）',
   voice: '山田花子',
   role: '主人公 · 女神カリーア轉世之「聖女」',
   age: '19歳',
   tagline: '「希望自己能成為拭去所有人淚水的存在。」',
   description: '在未被告知自己是特別存在的情況下長大成人的聖女。外表看似柔弱纖細，內心卻有著堅強的性格。',
   tint: '#9ecae8',
   art: ch + '01/stand.png',
   navi: ch + 'chara_navi01.png'
  },
  {
   id: 'gizerd',
   name: 'ギゼルド',
   cn: '吉澤爾德',
   voice: '八神仙',
   role: '攻略對象 · グランドール王國王太子',
   age: '19歳',
   tagline: '「我無意與妳過分親近。說到底，聖女不過是『容器』罷了。」',
   description: '格蘭多爾王國的王太子。是個時時心繫國家與子民的正直人物，但對兒女私情毫無興趣，對本應成為未來王妃的主人公態度冷淡。',
   tint: '#6e9de0',
   art: ch + '02/stand.png',
   navi: ch + 'chara_navi02.png'
  },
  {
   id: 'will',
   name: 'ウィル',
   cn: '威爾',
   voice: '三重奏',
   role: '攻略對象 · メイサ騎士團團長',
   age: '20歳',
   tagline: '「您是我應當守護之人，也是我重要的……朋……朋友。」',
   description: '以史上最年輕之姿就任梅薩騎士團團長的青年。不僅劍術高超，在團員之間也享有極高聲望。對提拔自己的ギゼルド心懷恩義，向他宣誓忠誠。',
   tint: '#58b89a',
   art: ch + '03/stand.png',
   navi: ch + 'chara_navi04.png'
  },
  {
   id: 'salinas',
   name: 'サリナス',
   cn: '薩利納斯',
   voice: '彩和矢',
   role: '攻略對象 · 三大貴族「メイディ家」當主／議會議長',
   age: '24歳',
   tagline: '「真是位惹人憐愛的人兒。就連妳絕望的神情，也撩撥著我的慾望。」',
   description: '三大貴族之一『梅迪家（メイディ家）』的當主。在由貴族組成的議會中擔任議長的同時，有時也會作為最高位魔術師親赴戰場，是位極其能幹且多才多藝的人物。然而與溫和的語氣相反，他內心冷酷無情，會以施行不把人當人看的殘酷行徑為樂。',
   tint: '#a77ce0',
   art: ch + '04/stand.png',
   navi: ch + 'chara_navi03.png'
  },
  {
   id: 'dalis',
   name: 'ダリス',
   cn: '達里斯',
   voice: '久喜大',
   role: '攻略對象 · メイサ騎士團副團長',
   age: '29歳',
   tagline: '「那就正常點說話吧，我這耳朵裡直發癢受不了啊。」',
   description: '梅薩騎士團副團長。總是瀟灑不羈，奉行著對誰都不設隔閡的處世之道。性格爽朗隨和，甚至會輕鬆地稱呼身為聖女的主人公為『小丫頭』。雖然有時乍看之下不太正經，內心深處卻懷抱著熾熱的情感。',
   tint: '#d98952',
   art: ch + '05/stand.png',
   navi: ch + 'chara_navi05.png'
  },
  {
   id: 'zilloll',
   name: 'ジルオール一世',
   cn: '吉爾奧爾一世',
   voice: '虎沢猫助',
   role: '攻略對象 · グランドール王國國王（略奪王）',
   age: '35歳',
   tagline: '「妳痛苦掙扎的模樣，想必會讓我十分愉悅吧。」',
   description: '格蘭多爾王國的國王。與喜好奢華而令國家傾頹的前王不同，因施行善政而深受子民愛戴。然而作為恢復本國財富的手段之一，他採取了侵略他國的做法，因此也被稱為『略奪王』。同時也以『厭惡人類』『厭惡聖女』聞名。',
   tint: '#c95164',
   art: ch + '06/stand.png',
   navi: ch + 'chara_navi07.png'
  },
  {
   id: 'fran',
   name: 'フラン',
   cn: '弗蘭',
   voice: '皇帝',
   role: '攻略對象 · 貴族三男',
   age: '28歳',
   tagline: '「啊！妳簡直就像那位女神カリーア一樣美麗耀眼！」',
   description: '因意想不到的契機而相識的開朗貴族三男。每當主人公消沉失落時，總會屢次安慰她。',
   tint: '#e0b85c',
   art: ch + '07/stand.png',
   navi: ch + 'chara_navi06.png'
  },
  {
   id: 'shade',
   name: 'シェイド',
   cn: '謝伊德',
   voice: '三楽章',
   role: '支援專案限定版《カタリナ編》限定攻略對象 · サリナス部下',
   age: '未公開',
   tagline: '「誰知道呢，連我自己也不太明白。但這想必也是一種贖罪吧。」',
   description: 'サリナス的部下，向他宣誓絕對的忠誠。但另一方面，他又掛念著遭到サリナス虐待的カタリナ，在暗中默默守護著她。',
   tint: '#7d8fa8',
   art: ch + '08/stand.png',
   navi: ch + 'chara_navi09.png'
  },
  {
   id: 'katarina',
   name: 'カタリナ',
   cn: '卡塔莉娜・菲爾・梅迪',
   voice: '手塚りょうこ',
   role: '《カタリナ編》主人公 · サリナス之妹',
   age: '19歳',
   tagline: '「我是カタリナ・フィル・メイディ。出身名門梅迪家之女，也是王妃候補。」',
   description: 'サリナス的妹妹。在主人公現身之前，原本預定以『聖女候補』的身份與ギゼルド結婚。因此最初對主人公抱有敵意，但在不斷相處交流後，逐漸展現出原本溫柔的一面來對待她。',
   tint: '#d97fa3',
   art: ch + '09/stand.png',
   navi: ch + 'chara_navi08.png'
  }
 ];

 const gallery = [
  {title: '公開 CG 01', thumb: gal + 'thum_01.png', image: gal + '01.jpg', source: site + 'gallery/'},
  {title: '公開 CG 02（R18 提示）', thumb: gal + 'thum_02.png', image: gal + '02.jpg', source: site + 'gallery/'},
  {title: '公開 CG 03', thumb: gal + 'thum_03.png', image: gal + '03.jpg', source: site + 'gallery/'},
  {title: '公開 CG 04', thumb: gal + 'thum_04.png', image: gal + '04.jpg', source: site + 'gallery/'},
  {title: '公開 CG 05', thumb: gal + 'thum_05.png', image: gal + '05.jpg', source: site + 'gallery/'}
 ];

 const editions = [
  {
   region: '通常版（實體）／ DL 版',
   date: '2026.12.25 發售',
   cover: prod + 'package_standard_sleeve.png',
   prices: [
    ['實體通常版', '¥11,000（含稅）'],
    ['DL 版（Animate Games）', '¥8,800（含稅）'],
    ['對應語言', '日語（同捆中／英翻譯版）']
   ],
   source: site + 'product/',
   items: [
    ['通常版書套封面', '那菜風誌繪製通常版限定插圖（Sleeve Case）。', prod + 'package_standard_sleeve.png'],
    ['通常版盒裝封面', '通常版盒裝外殼插圖（Tall Case），內附遊戲本篇 DL 卡（下載期限 7 年）。', prod + 'package_standard_tallcase.png'],
    ['通常版同捆特典', '特典 SS 冊子 40P（收錄 6 篇女主視角 SS，含 R18 場景）＋ 特典語音劇（ウィル／ダリス）。※DL 版不含 40P SS 冊子。', prod + 'package_standard_sleeve.png']
   ],
   note: 'PC（Windows 10/11 64bit）。中文翻譯版與英文翻譯版為同捆收錄（僅劇情文本翻譯，語音皆為日語）。'
  },
  {
   region: '支援プロジェクト限定版',
   date: '2026.12.25 左右寄送（※不再販）',
   cover: prod + 'package_support_sleeve.png',
   prices: [
    ['販售方式', '支援專案限定（不另行販售）'],
    ['特典冊子', '豪華 48P（7 篇男主視角 SS）'],
    ['限定附加篇', 'カタリナ編 DL 卡（指定檔位）']
   ],
   source: site + 'product/',
   items: [
    ['支援版限定書套封面', '針原玻璃繪製支援專案限定插圖（Sleeve Case）。', prod + 'package_support_sleeve.png'],
    ['支援版盒裝封面', '支援版盒裝外殼（Tall Case），附本篇 DL 卡、48P 豪華 SS 冊子（7 篇男主視角，含 R18）、特典語音劇（ギゼルド／サリナス／フラン）。', prod + 'package_support_tallcase.png'],
    ['カタリナ編（限定檔位）', '限 B～E、O～P 檔位同捆；可攻略ギゼルド／サリナス／シェイド（15 張 CG、6 種結局；翻譯版預定 2027 年 3 月末更新）。', prod + 'package_support_sleeve.png']
   ],
   note: '支援專案限定版不進行一般通路販售或再販；各 DL 卡下載期限為發售後 7 年。'
  }
 ];

 const shops = [
  {
   name: 'Stella Worth（ステラワース）',
   original: 'ステラワース',
   links: [{url: site + 'shopbonus/', label: '官網特典一覽'}],
   sets: [{
    name: '無償特典 ／ 有償特典 ／ 早期預約特典',
    images: [bonus + 'stera.png'],
    note: '無償：ギゼルド（CV.八神仙）新錄語音劇《あなたと共に走るために》（含 R18）。有償：ギゼルド＆女主新寫 SS 小冊子《その花言葉は》＋徽章 2 枚＋迷你相卡 2 枚＋立牌＋A4 資料夾。早期預約：ダリス新寫 SS 單頁《愛のにおい》（含 R18）。'
   }]
  },
  {
   name: 'Animate（アニメイト）',
   original: 'アニメイト',
   links: [{url: site + 'shopbonus/', label: '官網特典一覽'}],
   sets: [{
    name: '無償特典 ／ 有償特典',
    images: [bonus + 'anime.png'],
    note: '無償：サリナス（CV.彩和矢）新錄語音劇《失敗か成功か》＆ウィル新寫 SS《あなたを守りたい》（皆為 Streaming Code 卡，含 R18）。有償：サリナス＆女主新寫 SS 小冊子《――の香り～サリナス視点～》＋徽章 2 枚＋立牌＋A3 掛布。'
   }]
  },
  {
   name: 'Animate Games（DL 版）',
   original: 'アニメイトゲームス',
   links: [{url: 'https://www.animategames.jp/home/detail/44920', label: '前往 Animate Games'}],
   sets: [{
    name: 'DL 版限定特典',
    images: [],
    note: 'ウィル甜寵後日談《ウィルの甘々後日談》（含 R18 場景 CG）。※DL 版售價 ¥8,800（含稅），不含通常版 40P SS 冊子。'
   }]
  },
  {
   name: 'DLsite（DL 版）',
   original: 'DLsite',
   links: [{url: 'https://www.dlsite.com/pro/work/=/product_id/VJ01007212.html', label: '前往 DLsite'}],
   sets: [{
    name: '數位下載版販售頁',
    images: [],
    note: '於 DLsite 提供 PC 數位下載版販售。'
   }]
  },
  {
   name: 'Amazon',
   original: 'Amazon',
   links: [{url: site + 'shopbonus/', label: '官網特典一覽'}],
   sets: [{
    name: '無償特典',
    images: [],
    note: 'ウィル（CV.三重奏）新錄語音劇《剣を握る理由》（DLC 卡，含 R18）。'
   }]
  },
  {
   name: 'Sofmap（ソフマップ）',
   original: 'ソフマップ',
   links: [{url: site + 'shopbonus/', label: '官網特典一覽'}],
   sets: [{
    name: '無償特典 ／ 有償特典',
    images: [],
    note: '無償：フラン（CV.皇帝）新錄語音劇《夢でもうつつでも》（含 R18）。有償：フラン原創壓克力立牌＆心形徽章套裝。'
   }]
  },
  {
   name: '駿河屋（Suruga-ya）',
   original: '駿河屋',
   links: [{url: site + 'shopbonus/', label: '官網特典一覽'}],
   sets: [{
    name: '無償特典 ／ 有償特典',
    images: [],
    note: '無償：ジルオール一世（CV.虎沢猫助）新錄語音劇《可愛い妃のためならば》（含 R18）。有償：フィリア＆カタリナ B6 壓克力擺件。'
   }]
  },
  {
   name: 'アリスNET',
   original: 'アリスNET',
   links: [{url: site + 'shopbonus/', label: '官網特典一覽'}],
   sets: [{
    name: '無償特典',
    images: [],
    note: 'ウィル新寫 SS 單頁《湯でも流せない》（含 R18）。'
   }]
  }
 ];

 return {
  work: {
   name: 'The Goddess Of Tears ～Restoration～',
   original: 'The Goddess Of Tears～Restoration～',
   platform: 'PC (Windows 10/11)　/　MU　/　R18 育成戀愛模擬',
   hero: 'art/hero.webp',
   logo: 'art/logo.webp',
   date: '2026.12.25',
   dateNote: '已發售 · 同捆中／英翻譯版',
   links: [
    ['日版官網', site],
    ['Animate Games', 'https://www.animategames.jp/home/detail/44920'],
    ['DLsite', 'https://www.dlsite.com/pro/work/=/product_id/VJ01007212.html'],
    ['攻略提示', site + 'hint/']
   ],
   footer: [
    ['日版官網', site],
    ['製品情報', site + 'product/'],
    ['店鋪特典', site + 'shopbonus/']
   ],
   castSource: ['官網角色介紹', site + 'character/'],
   news: true,
   inlineStory: true,
   motion: 'float',
   gallerySpeed: 22
  },
  characters: profiles.map(p => ({
   ...p,
   original: p.name
  })),
  gallery,
  defaultSpeaker: 'フィリア',
  editions,
  shops,
  shopBase: site + 'shopbonus/',
  shopSource: site + 'shopbonus/'
 };
})();
