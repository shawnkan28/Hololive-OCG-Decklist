// Review the README.MD for details on what each table is used for.
export const types = [
  { id: 'oshi' },
  { id: 'holomem' },
  { id: 'cheer' },
  { id: 'support' }
];

export const sub_types = [
  { id: 'event' },
  { id: 'item' },
  { id: 'staff' },
  { id: 'tool' },
  { id: 'mascot' },
  { id: 'fan' },
  { id: 'buzz' }
];

export const colors = [
  { id: 'white',     jp: '白', en: 'White',     hex: '#c9bc9c' },
  { id: 'green',     jp: '緑', en: 'Green',     hex: '#4caf50' },
  { id: 'red',       jp: '赤', en: 'Red',       hex: '#e23d3d' },
  { id: 'blue',      jp: '青', en: 'Blue',      hex: '#3c82d8' },
  { id: 'purple',    jp: '紫', en: 'Purple',    hex: '#9257c4' },
  { id: 'yellow',    jp: '黄', en: 'Yellow',    hex: '#f2c037' },
  { id: 'colorless', jp: '◇', en: 'Colorless', hex: '#9aa3b2' }
];

export const rarities = [
  { id: 'SEC', label: 'Secret Rare', sort_order: 1, hex: '#c0392b' },
  { id: 'OUR', label: 'Oshi Ultra Rare', sort_order: 2, hex: '#d35400' },
  { id: 'UR',  label: 'Ultra Rare', sort_order: 3, hex: '#e67e22' },
  { id: 'HR',  label: 'Hyper Rare', sort_order: 4, hex: '#8e44ad' },
  { id: 'OSR', label: 'Oshi Special Rare', sort_order: 5, hex: '#16a085' },
  { id: 'SR',  label: 'Super Rare', sort_order: 6, hex: '#2980b9' },
  { id: 'SY',  label: 'Symphony', sort_order: 7, hex: '#16a085' },
  { id: 'S',   label: 'Special', sort_order: 8, hex: '#27ae60' },
  { id: 'RR',  label: 'Double Rare', sort_order: 9, hex: '#7f8c8d' },
  { id: 'R',   label: 'Rare', sort_order: 10, hex: '#95a5a6' },
  { id: 'U',   label: 'Uncommon', sort_order: 11, hex: '#3498db' },
  { id: 'C',   label: 'Common', sort_order: 12, hex: '#bdc3c7' },
  { id: 'OC',  label: 'Oshi Common', sort_order: 13, hex: '#1abc9c' },
  { id: 'P',   label: 'Promo', sort_order: 14, hex: '#f39c12' }
];

export const talents = [
  // Gen 0
  { id: 'sora',       name: 'Tokino Sora',               name_jp: 'ときのそら', unit: 'Gen 0' },
  { id: 'roboco',     name: 'Roboco-san',                name_jp: 'ロボ子さん', unit: 'Gen 0' },
  { id: 'miko',       name: 'Sakura Miko',               name_jp: 'さくらみこ', unit: 'Gen 0' },
  { id: 'suisei',     name: 'Hoshimachi Suisei',         name_jp: '星街すいせい', unit: 'Gen 0' },
  { id: 'azki',       name: 'AZKi',                      name_jp: 'AZKi', unit: 'Gen 0' },
  // Gen 1
  { id: 'haato',      name: 'Akai Haato',                name_jp: '赤井はあと', unit: 'Gen 1' },
  { id: 'aki',        name: 'Aki Rosenthal',             name_jp: 'アキ・ローゼンタール', unit: 'Gen 1' },
  { id: 'fubuki',     name: 'Shirakami Fubuki',          name_jp: '白上フブキ', unit: 'Gen 1' },
  { id: 'matsuri',    name: 'Natsuiro Matsuri',          name_jp: '夏色まつり', unit: 'Gen 1' },
  // Gen 2
  { id: 'choco',      name: 'Yuzuki Choco',              name_jp: '癒月ちょこ', unit: 'Gen 2' },
  { id: 'shion',      name: 'Murasaki Shion',            name_jp: '紫咲シオン', unit: 'Gen 2' },
  { id: 'ayame',      name: 'Nakiri Ayame',              name_jp: '百鬼あやめ', unit: 'Gen 2' },
  { id: 'subaru',     name: 'Oozora Subaru',             name_jp: '大空スバル', unit: 'Gen 2' },
  // GAMERS
  { id: 'mio',        name: 'Ookami Mio',                name_jp: '大神ミオ', unit: 'GAMERS' },
  { id: 'okayu',      name: 'Nekomata Okayu',            name_jp: '猫又おかゆ', unit: 'GAMERS' },
  { id: 'korone',     name: 'Inugami Korone',            name_jp: '戌神ころね', unit: 'GAMERS' },
  // Gen 3
  { id: 'pekora',     name: 'Usada Pekora',              name_jp: '兎田ぺこら', unit: 'Gen 3' },
  { id: 'flare',      name: 'Shiranui Flare',            name_jp: '不知火フレア', unit: 'Gen 3' },
  { id: 'noel',       name: 'Shirogane Noel',            name_jp: '白銀ノエル', unit: 'Gen 3' },
  { id: 'marine',     name: 'Houshou Marine',            name_jp: '宝鐘マリン', unit: 'Gen 3' },
  // Gen 4
  { id: 'kanata',     name: 'Amane Kanata',              name_jp: '天音かなた', unit: 'Gen 4' },
  { id: 'watame',     name: 'Tsunomaki Watame',          name_jp: '角巻わため', unit: 'Gen 4' },
  { id: 'towa',       name: 'Tokoyami Towa',             name_jp: '常闇トワ', unit: 'Gen 4' },
  { id: 'luna',       name: 'Himemori Luna',             name_jp: '姫森ルーナ', unit: 'Gen 4' },
  // Gen 5
  { id: 'lamy',       name: 'Yukihana Lamy',             name_jp: '雪花ラミィ', unit: 'Gen 5' },
  { id: 'nene',       name: 'Momosuzu Nene',             name_jp: '桃鈴ねね', unit: 'Gen 5' },
  { id: 'botan',      name: 'Shishiro Botan',            name_jp: '獅白ぼたん', unit: 'Gen 5' },
  { id: 'polka',      name: 'Omaru Polka',               name_jp: '尾丸ポルカ', unit: 'Gen 5' },
  // holoX
  { id: 'laplus',     name: 'La+ Darknesss',             name_jp: 'ラプラス・ダークネス', unit: 'holoX' },
  { id: 'lui',        name: 'Takane Lui',                name_jp: '鷹嶺ルイ', unit: 'holoX' },
  { id: 'koyori',     name: 'Hakui Koyori',              name_jp: '博衣こより', unit: 'holoX' },
  { id: 'chloe',      name: 'Sakamata Chloe',            name_jp: '沙花叉クロヱ', unit: 'holoX' },
  { id: 'iroha',      name: 'Kazama Iroha',              name_jp: '風真いろは', unit: 'holoX' },
  // ReGLOSS
  { id: 'ao',         name: 'Hiodoshi Ao',               name_jp: '火威青', unit: 'ReGLOSS' },
  { id: 'kanade',     name: 'Otonose Kanade',            name_jp: '音乃瀬奏', unit: 'ReGLOSS' },
  { id: 'ririka',     name: 'Ichijou Ririka',            name_jp: '一条莉々華', unit: 'ReGLOSS' },
  { id: 'raden',      name: 'Juufuutei Raden',           name_jp: '儒烏風亭らでん', unit: 'ReGLOSS' },
  { id: 'hajime',     name: 'Todoki Hajime',             name_jp: '轟はじめ', unit: 'ReGLOSS' },
  // FLOW GLOW
  { id: 'riona',      name: 'Isaki Riona',               name_jp: '響咲リオナ', unit: 'FLOW GLOW' },
  { id: 'niko',       name: 'Koganei Niko',              name_jp: '虎金妃笑虎', unit: 'FLOW GLOW' },
  { id: 'su',         name: 'Mizumiya Su',               name_jp: '水宮枢', unit: 'FLOW GLOW' },
  { id: 'chisato',    name: 'Rindo Chihaya',             name_jp: '輪堂千速', unit: 'FLOW GLOW' },
  { id: 'vivi',       name: 'Kikirara Vivi',             name_jp: '綺々羅々ヴィヴィ', unit: 'FLOW GLOW' },
  // EN Myth
  { id: 'calliope',   name: 'Mori Calliope',             name_jp: '森カリオペ', unit: 'Myth' },
  { id: 'kiara',      name: 'Takanashi Kiara',           name_jp: '小鳥遊キアラ', unit: 'Myth' },
  { id: 'inanis',     name: "Ninomae Ina'nis",           name_jp: '一伊那尓栖', unit: 'Myth' },
  { id: 'amelia',     name: 'Watson Amelia',             name_jp: 'ワトソン・アメリア', unit: 'Myth' },
  // EN Promise
  { id: 'irys',       name: 'IRyS',                      name_jp: 'IRyS', unit: 'Promise' },
  { id: 'kronii',     name: 'Ouro Kronii',               name_jp: 'オーロ・クロニー', unit: 'Promise' },
  { id: 'mumei',      name: 'Nanashi Mumei',             name_jp: '七詩ムメイ', unit: 'Promise' },
  { id: 'baelz',      name: 'Hakos Baelz',               name_jp: 'ハコス・ベールズ', unit: 'Promise' },
  // EN Advent
  { id: 'novella',    name: 'Shiori Novella',            name_jp: 'シオリ・ノヴェラ', unit: 'Advent' },
  { id: 'bijou',      name: 'Koseki Bijou',              name_jp: '古石ビジュー', unit: 'Advent' },
  { id: 'nerissa',    name: 'Nerissa Ravencroft',        name_jp: 'ネリッサ・レイヴンクロフト', unit: 'Advent' },
  { id: 'fuwamoco',   name: 'FUWAMOCO',                  name_jp: 'FUWAMOCO', unit: 'Advent' },
  { id: 'fuwawa',     name: 'Fuwawa Abyssgard',          name_jp: 'フワワ・アビスガード', unit: 'Advent' },
  { id: 'mococo',     name: 'Mococo Abyssgard',          name_jp: 'モココ・アビスガード', unit: 'Advent' },
  // EN Justice
  { id: 'bloodflame', name: 'Elizabeth Rose Bloodflame', name_jp: 'エリザベス・ローズ・ブラッドフレイム', unit: 'Justice' },
  { id: 'gigi',       name: 'Gigi Murin',                name_jp: 'ジジ・ムリン', unit: 'Justice' },
  { id: 'cecilia',    name: 'Cecilia Immergreen',        name_jp: 'セシリア・イマーグリーン', unit: 'Justice' },
  { id: 'raora',      name: 'Raora Panthera',            name_jp: 'ラオーラ・パンテーラ', unit: 'Justice' },
  // ID
  { id: 'risu',       name: 'Ayunda Risu',               name_jp: 'アユンダ・リス', unit: 'ID Gen 1' },
  { id: 'moona',      name: 'Moona Hoshinova',           name_jp: 'ムーナ・ホシノヴァ', unit: 'ID Gen 1' },
  { id: 'iofi',       name: 'Airani Iofifteen',          name_jp: 'アイラニ・イオフィフティーン', unit: 'ID Gen 1' },
  { id: 'ollie',      name: 'Kureiji Ollie',             name_jp: 'クレイジー・オリー', unit: 'ID Gen 2' },
  { id: 'anya',       name: 'Anya Melfissa',             name_jp: 'アーニャ・メルフィッサ', unit: 'ID Gen 2' },
  { id: 'reine',      name: 'Pavolia Reine',             name_jp: 'パヴォリア・レイネ', unit: 'ID Gen 2' },
  { id: 'zeta',       name: 'Vestia Zeta',               name_jp: 'ベスティア・ゼータ', unit: 'ID Gen 3' },
  { id: 'kaela',      name: 'Kaela Kovalskia',           name_jp: 'カエラ・コヴァルスキア', unit: 'ID Gen 3' },
  { id: 'kobo',       name: 'Kobo Kanaeru',              name_jp: 'こぼ・かなえる', unit: 'ID Gen 3' },
  // Unit unknown: please fill in
  { id: 'kyoko',      name: 'Hyakuto Kyoko',             name_jp: '百灯キョーコ', unit: 'Asobi Mawari Tai' },
  { id: 'mela',       name: 'Achichi Mela',              name_jp: '熱千めら', unit: 'Asobi Mawari Tai' },
  { id: 'tsuzuri',    name: 'Suzuna Tsuzuri',            name_jp: '鈴鳴つづり', unit: 'Asobi Mawari Tai' },
  { id: 'sopia',      name: 'Sorashina Sopia',           name_jp: '宙科そぴあ', unit: 'Asobi Mawari Tai'}
];

export const effect_types = [
  { id: 'oshi_skill',    label: 'Oshi Skill',    card_type_id: 'oshi' },
  { id: 'sp_oshi_skill', label: 'SP Oshi Skill', card_type_id: 'oshi' },
  { id: 'stage_skill',   label: 'Stage Skill',   card_type_id: 'oshi' },
  { id: 'arts_1',        label: 'Arts 1',        card_type_id: 'holomem' },
  { id: 'arts_2',        label: 'Arts 2',        card_type_id: 'holomem' },
  { id: 'extra',         label: 'Extra',         card_type_id: 'holomem' },
  { id: 'bloom_effect',  label: 'Bloom Effect',  card_type_id: 'holomem' },
  { id: 'collab_effect', label: 'Collab Effect', card_type_id: 'holomem' },
  { id: 'gift',          label: 'Gift',          card_type_id: 'holomem' },
  { id: 'ability',       label: 'Ability',       card_type_id: 'support' }
];
