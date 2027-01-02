const featureData = (() => {
 const site = 'https://www.otomate.jp/genroh/switch/';
 const profiles = [
  ['沙耶','','不思議な力を持つ少女','開朗而勤勞的少女。擁有「天眼」的特殊能力，能看見寄宿在人與物上的思念，辨明事物的本質。','#d98fa2'],
  ['源 義經','立花慎之介','源氏の御曹司','沒落源氏的公子，弁慶和琥太郎是他的郎黨。以打倒平家為志，十分信任身在鎌倉的兄長賴朝。喜歡吹笛，總是隨身帶著母親兒時贈予的龍笛，對年幼的沙耶十分關照。','#9d73ad'],
  ['武藏坊弁慶','津田健次郎','元比叡山の僧兵','昔日比叡山的僧兵，如今追隨義經。性格寡言，難以捉摸，卻很會照顧人，也喜歡下廚。','#d08730'],
  ['琥太郎','松岡禎丞','やんちゃな悪童','因某些緣由追隨義經的頑皮少年。身手輕盈，手指靈巧又能言善道，非常在意自己的個子矮小。','#847792'],
  ['佐藤 継信','三木眞一郎','硬派な武人','忠信的兄長，與義經一同度過平泉的時光，忠義深厚，將沙耶視為自己的妹妹。','#699dc6'],
  ['佐藤 忠信','鈴木裕斗','軟派な弓の名手','継信的弟弟，被譽為奧州第一的弓箭好手。待人親切，卻也常被旁人說總愛玩樂。','#e29f2d'],
  ['御影','子安武人','謎の鞍馬天狗','義經幼年時期的師父。出於不明原因想把沙耶帶走，身上充滿謎團。','#b70065']
 ];
 return {
  work:{
   name:'源狼 GENROH for Nintendo Switch', original:'源狼 GENROH for Nintendo Switch',
   hero:'art/hero.jpg', logo:'art/logo.png', date:'2027.04.22', dateNote:'日版發售預定',
   platform:'Nintendo Switch / Otomate Graffiti', inlineStory:true, news:true, gallerySpeed:24,
   links:[['日版官網',site],['官方 X','https://x.com/GENROH_otomate'],['開場影片','https://youtu.be/_yct48tdk_E']],
   footer:[['官方 X','https://x.com/GENROH_otomate'],['製品資訊',site+'product/']],
   castSource:['官方人物介紹',site+'chara/']
  },
  characters:profiles.map(([name,voice,role,description,tint],i)=>({
   name,voice,role,description,tint,
   art:`art/cast-${i}.png`,
   portrait:`art/portrait-${i}.png`,
   nameplate:`art/name-${i}.png`
  })),
  gallery:Array.from({length:6},(_,i)=>({image:`art/cg-${i}.jpg`,source:site+'gallery/'})),
  editions:[{
   region:'日文版',date:'2027.04.22 發售預定',cover:'art/normal.png',source:site+'product/',
   prices:[['通常版','¥7,150'],['特裝版','¥9,350'],['下載版','¥7,150']],
   items:[
    ['特裝版特典','特典小冊子收錄主視覺、封面插畫、角色介紹、全新短篇及「雪と郎党」特別企劃。復刻廣播劇 CD《雪の夜語り》講述義經一行人為了讓主角高興而建造雪屋的故事。','art/special-benefits.jpg'],
    ['實體版特典','通常版及特裝版內附雙面封套，背面為「源狼×平泉 推し活マップ」，標記無量光院跡、高館義經堂等作品相關史跡。','art/package.jpg'],
    ['預約特典','中村龍德全新繪製插畫卡、使用 2012 年通常版和限定版封面插畫的套盒，以及源狼×平泉聯動集章卡。集齊五家指定店鋪印章即可獲得限定徽章。','art/pre.jpg']
   ],
   note:'日版含稅建議售價，預約特典限實體版。'
  }],
  shops:genrohShops,
  shopBase:new URL('/features/genroh/',location.href).href,
  shopSource:site+'product/?page=1'
 };
})();
