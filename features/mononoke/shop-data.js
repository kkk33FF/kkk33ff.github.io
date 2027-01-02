const mononokeShops = [
 ['アニメイト Animate','animate','https://www.animate-onlineshop.jp/products/list.php?mode=search&smt=勿ノ怪契リ',[
  ['店鋪特典','廣播劇串流卡《眠れない夜》（煌仁、千曉、總佑）。'],
  ['Animate 限定套裝（特裝版）','限定小冊子（短篇《パジャマパーティー》及劇本）、廣播劇《それぞれの想い》與電子小冊子串流卡、3款徽章、壓克力立牌、透明卡、店鋪廣播劇串流卡。'],
  ['數位限定套裝（特裝版）','限定內容串流卡及店鋪廣播劇串流卡。'],
  ['分店及網店特典','澀谷、名古屋、橫濱 Vivre 及線上商店各有照片特典。']
 ]],
 ['ステラワース Stella Worth','stellaworth','https://www.stellaworth.co.jp/shop/item_list.php?nkw=%96%DC%83m%89%F6%8C_%83%8A&lc=&st=0&so=0&ei=0',[
  ['店鋪特典','廣播劇 CD《佐吉のお料理教室》（雅玖、煌仁、佐吉）。'],
  ['Stella 套裝','新錄語音 CD、特典小冊子（夏祭約會短篇）、店鋪廣播劇 CD。'],
  ['Special Stella 套裝','上述特典另加6款Q版徽章、6款Q版壓克力立牌吊飾、3款徽章、A4資料夾、B3布海報。'],
  ['早期預約特典','等身插畫照片；網購另有6款Q版照片。原公告截止日為2025年7月6日。']
 ]],
 ['ebten','ebten','https://ebten.jp/ebcco/p/7015025073101',[
  ['DX 套裝','壓克力板、6款徽章、5款L判照片、廣播劇 CD《正しい甘え方講座》（佐吉、煌仁、千曉）。'],
  ['DX＋Q版徽章套裝','DX套裝另加6款Q版徽章。']
 ]],
 ['BicCamera／アニメガ×ソフマップ','animega','https://a.sofmap.com/product_detail.aspx?sku=80037064',[
  ['限定套裝','5款愛心徽章、廣播劇 CD《千暁主催！ 美を追求する会》（雅玖、千曉、總佑）。']
 ]],
 ['WonderGOO','wondergoo','https://www.wonder.co.jp/benefit/game/detail/?id=29002',[
  ['原創特典','5張新撰寫留言卡。'],
  ['限定套裝','5張留言卡、廣播劇 CD《正しい甘え方講座》、5款徽章、3款壓克力立牌。']
 ]],
 ['Amazon Japan','amazon','https://amzn.asia/d/f0ozzYg',[['店鋪特典','方形貼紙。']]],
 ['あみあみ AmiAmi','amiami','https://slist.amiami.jp/top/search/list?s_keywords=勿ノ怪契リ',[['ami-hime 套裝','新撰寫短篇《狐と狸の甘い誘惑》及3款徽章。']]],
 ['アリスNET','alicenet','http://alicenet-girl.com/',[
  ['店鋪特典','5張附新撰寫留言的角色照片。'],
  ['Alice NET 套裝','另附描寫戰後角色心境的新撰寫短篇。']
 ]],
 ['お宝創庫','otakarasouko','https://www.ec.otakarasouko.com/shop/shopdetail.html?brandcode=000000641637',[['店鋪特典','B2布海報。']]],
 ['GAMECITY','gamecity','https://shop.gamecity.ne.jp/goods-search/?k=勿ノ怪契リ',[
  ['GAMECITY 套裝','5張新撰寫留言卡。'],
  ['豪華套裝','5張留言卡、壓克力磚及5張明信片。']
 ]],
 ['Joshin','joshin','https://joshinweb.jp/game/46584/4995857098880.html',[['店鋪特典','數位桌布。']]],
 ['TRADER','trader','http://www.trader.co.jp/shop/shopbrand.html?search=&sort=order&prize1=%CC%DE%A5%CE%B2%F8%B7%C0%A5%EA&originalcode1=%B8%C2%C4%EA',[['店鋪特典','6款壓克力吊飾。']]],
 ['Neowing','neowing','https://www.neowing.co.jp/searchuni?q=勿ノ怪契リ',[['店鋪特典','5張書籤（48 × 147 mm）。']]],
 ['宝島','takarajima','https://beak-takarajima.celosia.co.jp/shop/shopdetail.html?brandcode=000000006158',[['店鋪特典','6款57 mm徽章。']]],
 ['楽天ブックス','rakuten','https://books.rakuten.co.jp/rb/18160144/?l-id=search-c-item-img-02',[['店鋪特典','10 cm壓克力吊飾。']]]
].map(([name,asset,url,sets])=>({
 name,
 cover:`art/jp-${asset}.jpg`,
 links:[{url:url.replace(/^http:/,'https:'),label:'店鋪頁面'}],
 sets:sets.map(([name,note])=>({name,note,images:[]}))
}));
