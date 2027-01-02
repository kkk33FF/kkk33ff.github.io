const genrohShops = (() => {
 const labels = {
  animate_1:'新繪壓克力杯墊立牌',animate_2:'Animate 限定小冊子',animate_3:'限定小冊子電子版串流序號卡',animate_4:'新繪徽章 3 枚組',animate_5:'新繪迷你照片 3 張組',animate_6:'澀谷店限定照片',animate_7:'名古屋店限定照片',animate_8:'橫濱 VIVRE 店限定照片',animate_9:'札幌店限定照片',animate_10:'網路商店限定照片',
  stela_1:'2L 尺寸角色照片 6 張組',stela_2:'特別特典小冊子',stela_3:'新繪 Q 版徽章 7 枚組',stela_4:'新繪 Q 版壓克力立牌鑰匙圈 7 件組',stela_5:'新繪徽章 3 枚組',stela_6:'A4 透明文件夾',stela_7:'B3 布海報',stela_8:'新繪 Q 版壓克力立牌（約 15cm）',stela_9:'全身新繪插畫照片（實體店及網路商店）',stela_10:'Q 版新繪照片 7 張組（網路商店限定）',
  amiami_1:'新撰寫短篇 SS 紙',amiami_2:'徽章 7 種組',alice_1:'新撰寫留言角色照片 6 張組',alice_2:'新撰寫 SS 紙',ebten_1:'徽章 6 種組',ebten_2:'透明卡 6 種組',gamecity_1:'新撰寫留言卡 6 張組',gamecity_2:'B2 布海報',gamecity_3:'L 尺寸照片',joshin_1:'數位桌布',neowing_1:'書籤 6 張組（48 × 147mm）',sofmap_1:'心形徽章 6 枚組',takarajima_1:'徽章 7 枚組（44 × 70mm）',takarajima_2:'透明明信片 7 張組',rakuten_1:'壓克力立牌',goo_1:'徽章 7 種組'
 };
 const official='https://www.otomate.jp/genroh/switch/product/?page=1';
 const x='https://x.com/GENROH_otomate/status/';
 const set=(name,keys,note='')=>({name,images:keys.map(key=>`art/store-${key}.jpg`),labels:keys.map(key=>labels[key]),note});
 const announcement=(images,note)=>({name:'12 月 29 日官推 · 新撰寫特典介紹',images:images.map(name=>`art/${name}.jpg`),note});
 const shop=(name,sets,urls,post)=>({name,sets,links:[...urls.map(([label,url])=>({label,url})),...(post?[{label:'12 月 29 日官方 X',url:x+post}]:[])]});
 return [
  shop('Animate',[
   set('Animate 特典',['animate_1']),
   set('Animate 限定套裝',['animate_2','animate_3','animate_4','animate_5','animate_1'],'小冊子封面新繪角色為義經、弁慶、御影。收錄前日談及全員個別後日談。'),
   set('Animate 數位限定套裝',['animate_3','animate_1']),
   set('指定分店限定照片',['animate_6','animate_7','animate_8','animate_9','animate_10']),
   announcement(['shop-animate'],'前日談「月見酒」；六位攻略角色後日談「星見酒」「春は、頓食。」「天邪鬼、二人」「無垢なる刃」「夕凪の浜で」「桜闇に堕つ」。')
  ],[['購買連結','https://www.animate-onlineshop.jp/products/list.php?mode=search&smt=%E6%BA%90%E7%8B%BC+GENROH+for+Nintendo+Switch']],'2137822176564613195'),
  shop('Stella Worth',[
   set('店鋪特典',['stela_1']),
   set('Stella 套裝',['stela_2','stela_1']),
   set('Special Stella 套裝',['stela_2','stela_3','stela_4','stela_5','stela_6','stela_7','stela_1']),
   set('Special Stella＋角色別套裝（全 7 種）',['stela_2','stela_3','stela_4','stela_5','stela_6','stela_7','stela_8','stela_1']),
   set('早期預約特典',['stela_9','stela_10']),
   announcement(['shop-stella'],'高瀨美惠新撰寫六位攻略角色的短篇：「君待つ宵に」「星月夜の舟」「呑み初めの夜」「出湯の宿にて」「狐と忠信」「花の歌、星の声」。')
  ],[['套裝詳情','https://stellaworth.blog.fc2.com/blog-entry-6925.html'],['購買連結','https://www.stellaworth.co.jp/shop/item_list.php?category_id=&kw=%8C%B9%98T+GENROH+for+Nintendo+Switch']],'2137822427732390157'),
  shop('amiami',[
   set('amiami Pack',['amiami_1','amiami_2']),
   announcement(['shop-amiami'],'短篇「闇の底から」，為迎來悲劇的御影和女主角的後日談。')
  ],[['購買連結','https://slist.amiami.jp/top/search/list?s_keywords=%E6%BA%90%E7%8B%BC+GENROH+for+Nintendo+Switch&submit_btn=&s_st_list_preorder_available=1&s_st_list_backorder_available=1&s_st_list_newitem_available=1&s_st_condition_flg=1&pagemax=60']],'2137822679382056970'),
  shop('Alice NET',[
   set('店鋪特典',['alice_1']),
   set('Alice NET 套裝',['alice_1','alice_2']),
   announcement(['shop-alice-1','shop-alice-2'],'短篇「雪ちゃん無双」及全員留言主題「對妳的獨佔欲」。')
  ],[['購買連結','https://alicenet-girl.com/'],['官方特典清單',official]],'2137822930943832073'),
  shop('ebten',[set('ebten DX Pack',['ebten_1','ebten_2'])],[['購買連結','https://store.kadokawa.co.jp/shop/g/g7015027042221/']]),
  shop('GAMECITY',[
   set('GAMECITY 套裝',['gamecity_1']),
   set('GAMECITY 豪華套裝',['gamecity_1','gamecity_2','gamecity_3']),
   announcement(['shop-gamecity'],'成為戀人後，他送出的第一份禮物附上的留言。')
  ],[['購買連結','https://shop.gamecity.ne.jp/goods-search/?k=%E6%BA%90%E7%8B%BC+GENROH+for+Nintendo+Switch']],'2137823182606278788'),
  shop('Joshin',[set('店鋪特典',['joshin_1'])],[['購買連結','https://joshinweb.jp/game/46584/4995857099931.html']]),
  shop('Neowing',[set('店鋪特典',['neowing_1'])],[['購買連結','https://www.neowing.co.jp/searchuni?q=%E6%BA%90%E7%8B%BC+GENROH+for+Nintendo+Switch']]),
  shop('Bic Camera / animega × Sofmap',[set('限定套裝',['sofmap_1'])],[['Bic Camera','https://www.biccamera.com/bc/item/15842353/'],['animega × Sofmap','https://a.sofmap.com/product_detail.aspx?sku=80054748']]),
  shop('びっく宝島',[set('通常版',['takarajima_1']),set('特裝版',['takarajima_1','takarajima_2'])],[['購買連結','https://beak-takarajima.celosia.co.jp/shop/shopdetail.html?brandcode=000000007495&search=%B8%BB%CF%B5+GENROH+for+Nintendo+Switch&sort=']]),
  shop('楽天 Books',[set('店鋪特典',['rakuten_1'])],[['購買連結','https://books.rakuten.co.jp/rb/18923430/?l-id=search-c-item-text-02']]),
  shop('WonderGOO',[set('原創特典',['goo_1'])],[['購買連結','https://www.wonder.co.jp/benefit/game/detail/?id=30647']])
 ];
})();
