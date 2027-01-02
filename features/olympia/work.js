const featureData = (() => {
 const site = 'https://www.otomate.jp/olympia/catharsis/';
 const tints = ['#eed6de','#efc0b5','#edcf9b','#b1d7e9','#c4dfcf','#dfc7e6','#bddeea'];
 const names = ['オランピア','朱砂（アカザ）','玄葉（クロバ）','璃空（リクウ）','天草四郎時貞','縁（ヨスガ）','ヒムカ'];
 return {
  work: {
   name:'奥林匹亚的晚宴 Catharsis', original:'オランピアソワレ Catharsis',
   hero:'art/ogp.jpg', logo:'art/top_logo.png', date:'2027.01.14', dateNote:'繁中版预定',
   links:[['日版官网',site],['繁中版资讯','https://asia.gamesource-ent.com/zh-Hant-HK/news/detail/1318']],
   footer:[['官方 X','https://x.com/Olympia_otomate'],['日版官网',site+'news/']],
   news:true, castSource:['GSE 繁中角色介绍',gseCharacters], motion:'float', characterShape:'soft',
   gallerySpeed:27,
   particles:[
    [12,13,14,17,-6,'#ed91a9','tilted',19,'#ffd4d8'],
    [24,69,10,21,-4,'#87bbd8','slim',32,'#d2edf7'],
    [44,36,16,24,-13,'#bb9acf','wide',-15,'#eddbf3'],
    [74,18,13,18,-7,'#edac95','wide',28,'#ffe3c7'],
    [84,77,14,23,-12,'#8cc8b3','slim',7,'#d8efe2'],
    [29,53,13,22,-11,'#a59ecf','wide',-26,'#e6ddf8'],
    [57,87,11,19,-4,'#ef9ea8','tilted',44,'#ffd9c6'],
    [73,57,14,24,-17,'#d497be','tilted',15,'#f6d7e9'],
    [36,29,10,26,-8,'#9ccbba','wide',-34,'#e4f1db'],
    [88,41,12,23,-7,'#dfc695','tilted',32,'#f8ebc7'],
    [48,96,10,23,-4,'#ed91a9','wide',-12,'#ffd4d8'],
    [13,84,11,19,-7,'#87bbd8','slim',39,'#d2edf7'],
    [52,14,13,24,-11,'#bb9acf','tilted',-34,'#eddbf3'],
    [66,71,12,22,-14,'#edac95','wide',24,'#ffe3c7'],
    [8,45,9,25,-13,'#8cc8b3','slim',-48,'#d8efe2']
   ],
   story:{
    image:site+'story/img/story_bg.jpg', local:'art/world_bg.jpg', title:'物語',
    paragraphs:[
     '自虹色之雨傾瀉而下，已過了兩年半。\n在灑下真正光芒的太陽之下。',
     '多虧了以朱砂為首的年輕人，\n島上正悄然改變。',
     '【白】只有「女性」。',
     '因此，身為珍貴的【白】，\n奧林匹亞的婚儀為眾人所期盼。',
     '而她也深信，\n自己終將與靈魂的另一半結合。',
     '某一天，一位異鄉人漂到了天女島。',
     '那是一名擁有【白】之證的髮色的「男人」。',
     '為什麼這片海讓他通過？\n他的存在，將為這座島帶來什麼？'
    ],
    last:'「種子」此刻──萌芽', source:[site+'story/','原作物語']
   }
  },
  castOrder:[4,5,6,0,1,2,3],
  characters:tradProfiles.map(([name,voice,role,description],i)=>({
   name,voice:i===0?'':voice,role,description,tint:tints[i],original:names[i],
   portrait:site+`chara/img/bottom/navi_ch${i}.jpg`,
   portraitSignature:site+`chara/img/bottom/navi_ch${i}_name.png`,
   art:site+`chara/img/ch${i}_0.png`, local:`art/ch${i}_0.png`, signature:site+`chara/img/ch${i}_name.png`
  })),
  gallery:cgStories.map(([title],i)=>({
   title, image:site+`gallery/img/cg${i+1}.jpg`, local:`art/cg${i+1}.jpg`,
   dialogue:i===0?whiteStrangerDialogue:suppliedScenes[i+1]
  })),
  defaultSpeaker:'奧林匹亞',
  editions:editionGroups.map((group,i)=>({
   ...group, cover:i===0?gseImages+'0081a330c5227519a022b9a910728d24.png':site+'info/img/jacket.png',
   items:group.items.map(([name,description,image])=>[
    name,description,image.startsWith('art/')?image:(i===0?gseImages:site+'info/img/')+image
   ])
  })),
  shops:jpShops, shopBase:site+'info/', shopSource:site+'info/?page=shop'
 };
})();
