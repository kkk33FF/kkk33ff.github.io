const featureData = (() => {
 const site='https://www.otomate.jp/mononoke/';
 const traditionalRelease='https://app.mycard520.com.tw/news-跨越人類與妖怪界線的奇幻愛戀，nintendo-switch《物怪之契/';
 const profiles=[
  ['淵田結茉','','女主角×陰陽師','安倍晴明的後裔，身懷神祕力量的年輕陰陽師。無論人類或妖怪，遇到有困難的人，她總忍不住伸出援手。幼時召喚了式神朱桃。','#c9b8d1','20歲','160cm','蜂蜜蛋糕'],
  ['雅玖','浪川大輔','冷淡×沉默寡言','狼妖怪，統領深月鏡的首領，對人類與妖怪一視同仁。過去受傷時曾獲主角相助，在迴妖神社住過一段時間，從主角與總佑年幼時便像親人一樣照顧他們。','#c7929a','28歲（外表年齡）','178cm','團子'],
  ['煌仁','天﨑滉平','撒嬌鬼×腹黑','隱神刑部的孫子，也是狸貓妖怪一族的下任首領人選。看似漫不經心，實際很擅長討人歡心，言行往往經過盤算。在商店街因主角幫忙帶路而相識。','#bc9b69','18歲（外表年齡）','168cm','蜜豆寒天'],
  ['佐吉','近藤隆','叛逆大哥哥×超級天然呆','侍奉雅玖的鴉天狗。做事認真、重情重義，是值得依靠的大哥哥，偶爾因天然呆的一面被同伴作弄。他並不太信任人類，因主角撿到陽琉與陽菜的失物而相識。','#97b4b2','24歲（外表年齡）','180cm','仙貝'],
  ['千曉','戸谷菊之介','隨心所欲×執著','曾被封印在幻怪森林巨石中的九尾狐，因沉睡多年而常與現代脫節。性情溫和悠哉，行事隨心所欲，對認定的事物卻格外執著。在森林裡與主角相遇。','#dabb96','26歲（外表年齡）','176cm','羊羹'],
  ['蘆屋總佑','小林裕介','過保護哥哥×怕寂寞的人','蘆屋道滿的後裔，也是主角的青梅竹馬。幼時寄養在迴妖神社，長大後成為指導主角的陰陽師，像親哥哥一樣疼愛她，常常過度保護。','#a9bddd','23歲','172cm','最中']
 ];
 return {
  work:{
   name:'勿怪之契', original:'勿ノ怪契リ', date:'2027.03.25', dateNote:'繁中版預定',
   hero:'art/hero.webp', logo:'art/logo.png',
   links:[['繁中版公告',traditionalRelease],['日版官网',site],['Nintendo eShop','https://store-jp.nintendo.com/item/software/D70010000089052']],
   footer:[['官方 X','https://x.com/mononok_otomate'],['日版官网',site]],
   castSource:['傑仕登繁中角色介紹',traditionalRelease], news:true,
   inlineStory:true, gallerySpeed:22,
   shopSource:site+'info/?page=store',
  },
  characters:profiles.map(([name,voice,role,description,tint,age,height,food],i)=>({
   name,original:name,voice,role,description,tint,age,height,food,
   art:`art/cast-${i}.png`
  })),
  gallery:mononokeScenes.map(([title,dialogue],index)=>({
   title,dialogue,translated:true,image:`art/cg${index+1}.jpg`,source:site+`gallery/cg${index+1}.html`
  })),
  editions:[{
   region:'繁體中文版',date:'2027.03.25 預定',cover:'art/zh-jacket.webp',source:traditionalRelease,
   prices:[['一般版','NT$1,790 · HK$428']],
   items:[
    ['初回特典','首批實體版附一組六張雙面角色明信片。','art/zh-postcards.webp'],
    ['雙面封套','實體版封套正反印有兩款插圖，可翻面更換。','art/zh-reversible-cover.webp']
   ],
   note:'傑仕登於台灣與香港發行。Nintendo Switch，繁體中文字幕、日語語音，分級輔 15。價格為一般版建議售價。'
  },{
   region:'日文版',date:'2025.07.31',cover:'art/jacket.png',source:site+'info/',
   prices:[['通常版','¥8,580'],['特裝版','¥10,780'],['下載版','¥8,580']],
   items:[
    ['預約特典','廣播劇 CD《人気お菓子ランキング ～デートプランを添えて～》。五位攻略角色分享喜愛的甜點與理想約會。','art/jp-pre-order.png'],
    ['特裝版特典','特典小冊子（主視覺、角色資料、結局後與起始短篇）、原聲音樂資料 CD、廣播劇 CD《妖怪退治屋と夢の島》。','art/jp-special.png']
   ],
   note:'價格為日版含稅建議售價。預約特典限實體版，特典數量有限。'
  }],
  shops:mononokeShops,
  shopBase:new URL('/features/mononoke/',location.href).href,
  shopSource:site+'info/?page=store'
 };
})();
