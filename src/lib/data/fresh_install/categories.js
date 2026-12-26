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
  { id: 'SEC', label: 'Secret Rare', sort_order: 1 },
  { id: 'OUR', label: 'Oshi Ultra Rare', sort_order: 2 },
  { id: 'UR',  label: 'Ultra Rare', sort_order: 3 },
  { id: 'HR',  label: 'Hyper Rare', sort_order: 4 },
  { id: 'OSR', label: 'Oshi Special Rare', sort_order: 5 },
  { id: 'SR',  label: 'Super Rare', sort_order: 6 },
  { id: 'SY',  label: 'Symphony', sort_order: 7},
  { id: 'S',   label: 'Special', sort_order: 8 },
  { id: 'RR',  label: 'Double Rare', sort_order: 9 },
  { id: 'R',   label: 'Rare', sort_order: 10 },
  { id: 'U',   label: 'Uncommon', sort_order: 11 },
  { id: 'C',   label: 'Common', sort_order: 12 },
  { id: 'OC',  label: 'Oshi Common', sort_order: 13 },
  { id: 'P',   label: 'Promo', sort_order: 14 }
];

export const talents = [
  // Gen 0
  { id: 'sora',       name: 'Tokino Sora',               unit: 'Gen 0' },
  { id: 'roboco',     name: 'Roboco-san',                unit: 'Gen 0' },
  { id: 'miko',       name: 'Sakura Miko',               unit: 'Gen 0' },
  { id: 'suisei',     name: 'Hoshimachi Suisei',         unit: 'Gen 0' },
  { id: 'azki',       name: 'AZKi',                      unit: 'Gen 0' },
  // Gen 1
  { id: 'haato',      name: 'Akai Haato',                unit: 'Gen 1' },
  { id: 'aki',        name: 'Aki Rosenthal',             unit: 'Gen 1' },
  { id: 'fubuki',     name: 'Shirakami Fubuki',          unit: 'Gen 1' },
  { id: 'matsuri',    name: 'Natsuiro Matsuri',          unit: 'Gen 1' },
  // Gen 2
  { id: 'choco',      name: 'Yuzuki Choco',              unit: 'Gen 2' },
  { id: 'shion',      name: 'Murasaki Shion',            unit: 'Gen 2' },
  { id: 'ayame',      name: 'Nakiri Ayame',              unit: 'Gen 2' },
  { id: 'subaru',     name: 'Oozora Subaru',             unit: 'Gen 2' },
  // GAMERS
  { id: 'mio',        name: 'Ookami Mio',                unit: 'GAMERS' },
  { id: 'okayu',      name: 'Nekomata Okayu',            unit: 'GAMERS' },
  { id: 'korone',     name: 'Inugami Korone',            unit: 'GAMERS' },
  // Gen 3
  { id: 'pekora',     name: 'Usada Pekora',              unit: 'Gen 3' },
  { id: 'flare',      name: 'Shiranui Flare',            unit: 'Gen 3' },
  { id: 'noel',       name: 'Shirogane Noel',            unit: 'Gen 3' },
  { id: 'marine',     name: 'Houshou Marine',            unit: 'Gen 3' },
  // Gen 4
  { id: 'kanata',     name: 'Amane Kanata',              unit: 'Gen 4' },
  { id: 'watame',     name: 'Tsunomaki Watame',          unit: 'Gen 4' },
  { id: 'towa',       name: 'Tokoyami Towa',             unit: 'Gen 4' },
  { id: 'luna',       name: 'Himemori Luna',             unit: 'Gen 4' },
  // Gen 5
  { id: 'lamy',       name: 'Yukihana Lamy',             unit: 'Gen 5' },
  { id: 'nene',       name: 'Momosuzu Nene',             unit: 'Gen 5' },
  { id: 'botan',      name: 'Shishiro Botan',            unit: 'Gen 5' },
  { id: 'polka',      name: 'Omaru Polka',               unit: 'Gen 5' },
  // holoX
  { id: 'laplus',     name: 'La+ Darknesss',             unit: 'holoX' },
  { id: 'lui',        name: 'Takane Lui',                unit: 'holoX' },
  { id: 'koyori',     name: 'Hakui Koyori',              unit: 'holoX' },
  { id: 'chloe',      name: 'Sakamata Chloe',            unit: 'holoX' },
  { id: 'iroha',      name: 'Kazama Iroha',              unit: 'holoX' },
  // ReGLOSS
  { id: 'ao',         name: 'Hiodoshi Ao',               unit: 'ReGLOSS' },
  { id: 'kanade',     name: 'Otonose Kanade',            unit: 'ReGLOSS' },
  { id: 'ririka',     name: 'Ichijou Ririka',            unit: 'ReGLOSS' },
  { id: 'raden',      name: 'Juufuutei Raden',           unit: 'ReGLOSS' },
  { id: 'hajime',     name: 'Todoki Hajime',             unit: 'ReGLOSS' },
  // FLOW GLOW
  { id: 'riona',      name: 'Isaki Riona',               unit: 'FLOW GLOW' },
  { id: 'niko',       name: 'Koganei Niko',              unit: 'FLOW GLOW' },
  { id: 'su',         name: 'Mizumiya Su',               unit: 'FLOW GLOW' },
  { id: 'chisato',    name: 'Rindo Chihaya',             unit: 'FLOW GLOW' },
  { id: 'vivi',       name: 'Kikirara Vivi',             unit: 'FLOW GLOW' },
  // EN Myth
  { id: 'calliope',   name: 'Mori Calliope',             unit: 'Myth' },
  { id: 'kiara',      name: 'Takanashi Kiara',           unit: 'Myth' },
  { id: 'inanis',     name: "Ninomae Ina'nis",           unit: 'Myth' },
  { id: 'amelia',     name: 'Watson Amelia',             unit: 'Myth' },
  // EN Promise
  { id: 'irys',       name: 'IRyS',                      unit: 'Promise' },
  { id: 'kronii',     name: 'Ouro Kronii',               unit: 'Promise' },
  { id: 'mumei',      name: 'Nanashi Mumei',             unit: 'Promise' },
  { id: 'baelz',      name: 'Hakos Baelz',               unit: 'Promise' },
  // EN Advent
  { id: 'novella',    name: 'Shiori Novella',            unit: 'Advent' },
  { id: 'bijou',      name: 'Koseki Bijou',              unit: 'Advent' },
  { id: 'nerissa',    name: 'Nerissa Ravencroft',        unit: 'Advent' },
  { id: 'fuwamoco',   name: 'FUWAMOCO',                  unit: 'Advent' },
  { id: 'fuwawa',     name: 'Fuwawa Abyssgard',          unit: 'Advent' },
  { id: 'mococo',     name: 'Mococo Abyssgard',          unit: 'Advent' },
  // EN Justice
  { id: 'bloodflame', name: 'Elizabeth Rose Bloodflame', unit: 'Justice' },
  { id: 'gigi',       name: 'Gigi Murin',                unit: 'Justice' },
  { id: 'cecilia',    name: 'Cecilia Immergreen',        unit: 'Justice' },
  { id: 'raora',      name: 'Raora Panthera',            unit: 'Justice' },
  // ID
  { id: 'risu',       name: 'Ayunda Risu',               unit: 'ID Gen 1' },
  { id: 'moona',      name: 'Moona Hoshinova',           unit: 'ID Gen 1' },
  { id: 'iofi',       name: 'Airani Iofifteen',          unit: 'ID Gen 1' },
  { id: 'ollie',      name: 'Kureiji Ollie',             unit: 'ID Gen 2' },
  { id: 'anya',       name: 'Anya Melfissa',             unit: 'ID Gen 2' },
  { id: 'reine',      name: 'Pavolia Reine',             unit: 'ID Gen 2' },
  { id: 'zeta',       name: 'Vestia Zeta',               unit: 'ID Gen 3' },
  { id: 'kaela',      name: 'Kaela Kovalskia',           unit: 'ID Gen 3' },
  { id: 'kobo',       name: 'Kobo Kanaeru',              unit: 'ID Gen 3' },
  // Unit unknown: please fill in
  { id: 'kyoko',      name: 'Hyakuto Kyoko',             unit: 'Asobi Mawari Tai' },
  { id: 'mela',       name: 'Achichi Mela',              unit: 'Asobi Mawari Tai' },
  { id: 'tsuzuri',    name: 'Suzuna Tsuzuri',            unit: 'Asobi Mawari Tai' },
  { id: 'sopia',      name: 'Sorashina Sopia',           unit: 'Asobi Mawari Tai'}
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
