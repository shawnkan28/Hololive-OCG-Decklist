// Card list for set hSD21 (20 cards).
// Added from the official card list (https://hololive-official-cardgame.com/cardlist/cardsearch/?expansion=hSD21).

export const cards = {
	set: {
		id: 'hsd21',
		label: 'hSD21',
		category: 'start_deck',
		sort_order: 32,
		name_en: 'Start Deck: Asobi Mawari Tai Oshi Achichi Mela',
		name_jp: 'スタートデッキ アソビ★まわり隊！推し 熱千めら',
		color: '#9257c4',
		release_jp: '2026-10-30',
		release_en: null,
		url: 'https://hololive-official-cardgame.com/products_detail/sd_kyoko-mela/'
	},
	cards: [
		{
			set: 'hsd21',
			setLabel: 'hSD21',
			rarity: 'C',
			number: 'hBP01-104',
			isReprint: true,
			isErrata: false,
			name: 'ふつうのパソコン',
			nameEn: 'Regular PC',
			talents: [],
			colors: ['colorless'],
			url: 'https://hololive-official-cardgame.com/cardlist/?id=145',
			image:
				'https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-104_C.png',
			imagePath: 'hBP01/hBP01-104_C.webp',
			cardType: 'support',
			cardSubType: 'item',
			isLimited: false,
			effects: [
				{
					type: 'ability',
					text: 'Reveal 1 Debut holomem from your deck, and place it on Stage. Then, shuffle the deck.'
				}
			],
			officialId: 145,
			officialName: 'ふつうのパソコン',
			officialImage: '/wp-content/images/cardlist/hBP01/hBP01-104_C.png',
			illustrator: 'JinArt KABAKURA'
		},
		{
			set: 'hsd21',
			setLabel: 'hSD21',
			rarity: 'C',
			number: 'hBP05-074',
			isReprint: true,
			isErrata: false,
			name: 'フレンドリーパソコン(パラレル)',
			nameEn: 'Friendly PC (Parallel)',
			talents: [],
			colors: ['colorless'],
			url: 'https://hololive-official-cardgame.com/cardlist/?id=1264',
			image:
				'https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-074_C.png',
			imagePath: 'hBP05/hBP05-074_C.webp',
			cardType: 'support',
			cardSubType: 'item',
			isLimited: false,
			effects: [
				{
					type: 'ability',
					text: 'Reveal 1~2 Debut holomem with Extra "You may include any number of this holomem in the deck" from your deck, and place them on stage. Then, shuffle the deck. If 2 Debut holomem were placed, return 1 card from your hand to the bottom of the deck.'
				}
			],
			officialId: 1264,
			officialName: 'フレンドリーパソコン',
			officialImage: '/wp-content/images/cardlist/hBP05/hBP05-074_C.png',
			illustrator: '六九導イツキ'
		},
		{
			set: 'hsd21',
			setLabel: 'hSD21',
			rarity: 'C',
			number: 'hSD01-017',
			isReprint: true,
			isErrata: false,
			name: 'マネちゃん(パラレル/hBP04)',
			nameEn: 'Mane-chan (Parallel/hBP04)',
			talents: [],
			colors: ['colorless'],
			url: 'https://hololive-official-cardgame.com/cardlist/?id=17',
			image:
				'https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-017_C.png',
			imagePath: 'hSD01/hSD01-017_C.webp',
			cardType: 'support',
			cardSubType: 'staff',
			isLimited: true,
			effects: [
				{
					type: 'ability',
					text: 'This card can only be used if you have 1 or more cards in hand excluding this card.\n\nReturn all of the cards in your hand to the deck and shuffle it. Then, draw 5 cards.\n\nLIMITED：Usable only 1 per turn.'
				}
			],
			officialId: 17,
			officialName: 'マネちゃん',
			officialImage: '/wp-content/images/cardlist/hSD01/hSD01-017_C.png',
			illustrator: '株式会社HIKE / Trigono'
		},
		{
			set: 'hsd21',
			setLabel: 'hSD21',
			rarity: 'C',
			number: 'hSD14-010',
			isReprint: true,
			isErrata: false,
			name: 'holoAN(パラレル/hBP08)',
			nameEn: 'holoAN (Parallel/hBP08)',
			talents: [],
			colors: ['colorless'],
			url: 'https://hololive-official-cardgame.com/cardlist/?id=3042',
			image:
				'https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD20/hSD14-010_C_03.png',
			imagePath: 'hSD20/hSD14-010_C_03.webp',
			cardType: 'support',
			cardSubType: 'staff',
			isLimited: true,
			effects: [
				{ type: 'ability', text: '自分のデッキを３枚引く。\n\nLIMITED:ターンに1枚しか使えない。' }
			],
			officialId: 3042,
			officialName: 'holoAN',
			officialImage: '/wp-content/images/cardlist/hSD20/hSD14-010_C_03.png',
			illustrator: '白襟'
		},
		{
			set: 'hsd21',
			setLabel: 'hSD21',
			rarity: 'C',
			number: 'hSD20-008',
			isReprint: true,
			isErrata: false,
			name: '宙科そぴあ',
			nameEn: 'Sorashina Sopia',
			talents: ['sopia'],
			colors: ['blue'],
			url: 'https://hololive-official-cardgame.com/cardlist/?id=3035',
			image:
				'https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD20/hSD20-008_C.png',
			imagePath: 'hSD20/hSD20-008_C.webp',
			cardType: 'holomem',
			cardSubType: null,
			isLimited: false,
			tags: ['#アソビ★まわり隊！'],
			hp: 120,
			bloomLevel: 'Debut',
			batonPass: ['colorless'],
			effects: [
				{
					type: 'gift',
					text: '夢は弾けるビッグバン！\n相手のターンで、このホロメンがダウンした時、自分のデッキを1枚引く。'
				},
				{ type: 'arts_1', text: '全部この目で確かめにいくよ！　10' },
				{ type: 'extra', text: 'このホロメンはデッキに何枚でも入れられる' }
			],
			officialId: 3035,
			officialName: '宙科そぴあ',
			officialImage: '/wp-content/images/cardlist/hSD20/hSD20-008_C.png'
		},
		{
			set: 'hsd21',
			setLabel: 'hSD21',
			rarity: 'U',
			number: 'hSD20-009',
			isReprint: true,
			isErrata: false,
			name: '宙科そぴあ',
			nameEn: 'Sorashina Sopia',
			talents: ['sopia'],
			colors: ['blue'],
			url: 'https://hololive-official-cardgame.com/cardlist/?id=3036',
			image:
				'https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD20/hSD20-009_U.png',
			imagePath: 'hSD20/hSD20-009_U.webp',
			cardType: 'holomem',
			cardSubType: null,
			isLimited: false,
			tags: ['#アソビ★まわり隊！'],
			hp: 160,
			bloomLevel: '1st',
			batonPass: ['colorless'],
			effects: [
				{
					type: 'bloom_effect',
					text: '面白さの探求\n自分のステージに#アソビ★まわり隊！を持つホロメンが3人以上いるなら、このホロメンのエール1枚をアーカイブできる：自分のデッキを2枚引く。'
				},
				{ type: 'arts_1', text: '抑えきれない知的好奇心　30' }
			],
			officialId: 3036,
			officialName: '宙科そぴあ',
			officialImage: '/wp-content/images/cardlist/hSD20/hSD20-009_U.png',
			illustrator: 'カロクチトセ'
		},
		{
			set: 'hsd21',
			setLabel: 'hSD21',
			rarity: 'R',
			number: 'hSD20-010',
			isReprint: true,
			isErrata: false,
			name: '宙科そぴあ',
			nameEn: 'Sorashina Sopia',
			talents: ['sopia'],
			colors: ['blue'],
			url: 'https://hololive-official-cardgame.com/cardlist/?id=3037',
			image:
				'https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD20/hSD20-010_R.png',
			imagePath: 'hSD20/hSD20-010_R.webp',
			cardType: 'holomem',
			cardSubType: null,
			isLimited: false,
			tags: ['#アソビ★まわり隊！'],
			hp: 130,
			bloomLevel: '1st',
			batonPass: ['colorless'],
			effects: [
				{
					type: 'bloom_effect',
					text: '仲間を探すぞ～！\n自分のデッキの上から3枚を見る。その中から、#アソビ★まわり隊！を持つホロメン1枚を公開し、手札に加える。そして残ったカードを好きな順でデッキの下に戻す。'
				},
				{
					type: 'arts_1',
					text: '面白いもの見つけたよ！　50\nこのホロメンのエール1枚を自分の他の#アソビ★まわり隊！を持つホロメンに付け替えられる。'
				}
			],
			officialId: 3037,
			officialName: '宙科そぴあ',
			officialImage: '/wp-content/images/cardlist/hSD20/hSD20-010_R.png',
			illustrator: '大熊まい'
		},
		{
			set: 'hsd21',
			setLabel: 'hSD21',
			rarity: 'RR',
			number: 'hSD20-011',
			isReprint: true,
			isErrata: false,
			name: '宙科そぴあ',
			nameEn: 'Sorashina Sopia',
			talents: ['sopia'],
			colors: ['blue'],
			url: 'https://hololive-official-cardgame.com/cardlist/?id=3038',
			image:
				'https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD20/hSD20-011_RR.png',
			imagePath: 'hSD20/hSD20-011_RR.webp',
			cardType: 'holomem',
			cardSubType: null,
			isLimited: false,
			tags: ['#アソビ★まわり隊！'],
			hp: 200,
			bloomLevel: '2nd',
			batonPass: ['colorless', 'colorless'],
			effects: [
				{
					type: 'collab_effect',
					text: '（自称）天才宇宙飛行士\n自分のアーカイブのエール2枚を自分の#アソビ★まわり隊！を持つホロメン1人に送れる。'
				},
				{
					type: 'arts_1',
					text: '「ひらめき」担当　80+　特攻:白+50\nこのホロメンのエール1～3枚をアーカイブできる:アーカイブしたエール1枚につき、このアーツ+20。'
				}
			],
			officialId: 3038,
			officialName: '宙科そぴあ',
			officialImage: '/wp-content/images/cardlist/hSD20/hSD20-011_RR.png',
			illustrator: '夕城'
		},
		{
			set: 'hsd21',
			setLabel: 'hSD21',
			rarity: 'U',
			number: 'hSD20-012',
			isReprint: true,
			isErrata: false,
			name: 'アソビ★まわり隊！',
			nameEn: 'Asobi Mawari Tai!',
			talents: [],
			colors: ['colorless'],
			url: 'https://hololive-official-cardgame.com/cardlist/?id=3039',
			image:
				'https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD20/hSD20-012_U.png',
			imagePath: 'hSD20/hSD20-012_U.webp',
			cardType: 'support',
			cardSubType: 'event',
			isLimited: true,
			effects: [
				{
					type: 'ability',
					text: 'このカードは、自分の手札がこのカードを含まずに6枚以下でなければ使えない。\n\n\n\n自分のデッキの上から4枚を見る。その中から、#アソビ★まわり隊！を持つホロメンを好きな枚数公開し、公開したホロメンを手札に加える。そして残ったカードを好きな順でデッキの下に戻す。\n\n\n\nLIMITED:ターンに1枚しか使えない。'
				}
			],
			officialId: 3039,
			officialName: 'アソビ★まわり隊！',
			officialImage: '/wp-content/images/cardlist/hSD20/hSD20-012_U.png',
			illustrator: '緜'
		},
		{
			set: 'hsd21',
			setLabel: 'hSD21',
			rarity: 'U',
			number: 'hSD20-013',
			isReprint: true,
			isErrata: false,
			name: 'ぐるぐるTIME！',
			nameEn: 'Guru Guru TIME!',
			talents: [],
			colors: ['colorless'],
			url: 'https://hololive-official-cardgame.com/cardlist/?id=3040',
			image:
				'https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD20/hSD20-013_U.png',
			imagePath: 'hSD20/hSD20-013_U.webp',
			cardType: 'support',
			cardSubType: 'event',
			isLimited: true,
			effects: [
				{
					type: 'ability',
					text: 'このカードは、自分のステージのホロメン全員が#アソビ★まわり隊！を持つホロメンでなければ使えない。\n\n\n\n相手のバックホロメン1人を選ぶ。選んだホロメンと相手のセンターホロメンを交代させる。その後、相手と勝敗が決まるまでじゃんけんする。自分が勝ったなら、自分のデッキを3枚引く。\n\n\n\nLIMITED:ターンに1枚しか使えない。'
				}
			],
			officialId: 3040,
			officialName: 'ぐるぐるTIME！',
			officialImage: '/wp-content/images/cardlist/hSD20/hSD20-013_U.png',
			illustrator: 'deru'
		},
		{
			set: 'hsd21',
			setLabel: 'hSD21',
			rarity: 'OSR',
			number: 'hSD21-001',
			isReprint: false,
			isErrata: false,
			name: '熱千めら',
			nameEn: 'Achichi Mela',
			talents: ['mela'],
			colors: ['purple'],
			url: 'https://hololive-official-cardgame.com/cardlist/?id=3043',
			image:
				'https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD21/hSD21-001_OSR.png',
			imagePath: 'hSD21/hSD21-001_OSR.webp',
			cardType: 'oshi',
			cardSubType: null,
			isLimited: false,
			life: 5,
			effects: [
				{
					type: 'stage_skill',
					text: 'サラマンダーの恩返し自分のホロメンがコラボした時、自分のセンターが〈熱千めら〉なら、自分のデッキを1枚引き、手札1枚をアーカイブする。'
				},
				{
					type: 'oshi_skill',
					text: '[ホロパワー:-2]ご利益じゃ！[ターンに1回]自分のステージのホロメン1人を選ぶ。自分のアーカイブのギフトを持つホロメン1枚につき、このターンの間、選んだホロメンのアーツ+10。さらに、選んだホロメンが〈熱千めら〉なら、そのホロメンのアーツに必要な無色-1。'
				}
			],
			officialId: 3043,
			officialName: '熱千めら',
			officialImage: '/wp-content/images/cardlist/hSD21/hSD21-001_OSR.png',
			illustrator: '夕城'
		},
		{
			set: 'hsd21',
			setLabel: 'hSD21',
			rarity: 'C',
			number: 'hSD21-002',
			isReprint: false,
			isErrata: false,
			name: '熱千めら',
			nameEn: 'Achichi Mela',
			talents: ['mela'],
			colors: ['purple'],
			url: 'https://hololive-official-cardgame.com/cardlist/?id=3044',
			image:
				'https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD21/hSD21-002_C.png',
			imagePath: 'hSD21/hSD21-002_C.webp',
			cardType: 'holomem',
			cardSubType: null,
			isLimited: false,
			tags: ['#アソビ★まわり隊！'],
			hp: 120,
			bloomLevel: 'Debut',
			batonPass: ['colorless'],
			effects: [
				{ type: 'gift', text: '防火対策 基礎！\nこのホロメンが受けるアーツダメージ-10。' },
				{ type: 'arts_1', text: '火の用心じゃ～！　20' },
				{ type: 'extra', text: 'このホロメンはデッキに何枚でも入れられる' }
			],
			officialId: 3044,
			officialName: '熱千めら',
			officialImage: '/wp-content/images/cardlist/hSD21/hSD21-002_C.png'
		},
		{
			set: 'hsd21',
			setLabel: 'hSD21',
			rarity: 'U',
			number: 'hSD21-003',
			isReprint: false,
			isErrata: false,
			name: '熱千めら',
			nameEn: 'Achichi Mela',
			talents: ['mela'],
			colors: ['purple'],
			url: 'https://hololive-official-cardgame.com/cardlist/?id=3045',
			image:
				'https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD21/hSD21-003_U.png',
			imagePath: 'hSD21/hSD21-003_U.webp',
			cardType: 'holomem',
			cardSubType: null,
			isLimited: false,
			tags: ['#アソビ★まわり隊！'],
			hp: 130,
			bloomLevel: 'Debut',
			batonPass: ['colorless'],
			effects: [
				{
					type: 'collab_effect',
					text: '炎を鎮める不思議な力\n自分が後攻で最初のターンなら、自分のデッキから、ギフトを持つ〈熱千めら〉2枚を公開する。その中から1枚を手札に加え、残ったカードをアーカイブする。そしてデッキをシャッフルする。'
				},
				{ type: 'arts_1', text: '響く拍子木　20' }
			],
			officialId: 3045,
			officialName: '熱千めら',
			officialImage: '/wp-content/images/cardlist/hSD21/hSD21-003_U.png',
			illustrator: '那桜'
		},
		{
			set: 'hsd21',
			setLabel: 'hSD21',
			rarity: 'C',
			number: 'hSD21-004',
			isReprint: false,
			isErrata: false,
			name: '熱千めら',
			nameEn: 'Achichi Mela',
			talents: ['mela'],
			colors: ['purple'],
			url: 'https://hololive-official-cardgame.com/cardlist/?id=3046',
			image:
				'https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD21/hSD21-004_C.png',
			imagePath: 'hSD21/hSD21-004_C.webp',
			cardType: 'holomem',
			cardSubType: null,
			isLimited: false,
			tags: ['#アソビ★まわり隊！'],
			hp: 160,
			bloomLevel: '1st',
			batonPass: ['colorless'],
			effects: [
				{ type: 'gift', text: '防火対策 応用！\nこのホロメンが受けるアーツダメージ-20。' },
				{
					type: 'arts_1',
					text: '元気な頑張り屋　30\n自分のデッキを1枚引き、手札1枚をアーカイブする。'
				}
			],
			officialId: 3046,
			officialName: '熱千めら',
			officialImage: '/wp-content/images/cardlist/hSD21/hSD21-004_C.png',
			illustrator: 'にゃまそ'
		},
		{
			set: 'hsd21',
			setLabel: 'hSD21',
			rarity: 'U',
			number: 'hSD21-005',
			isReprint: false,
			isErrata: false,
			name: '熱千めら',
			nameEn: 'Achichi Mela',
			talents: ['mela'],
			colors: ['purple'],
			url: 'https://hololive-official-cardgame.com/cardlist/?id=3047',
			image:
				'https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD21/hSD21-005_U.png',
			imagePath: 'hSD21/hSD21-005_U.webp',
			cardType: 'holomem',
			cardSubType: null,
			isLimited: false,
			tags: ['#アソビ★まわり隊！'],
			hp: 170,
			bloomLevel: '1st',
			batonPass: ['colorless'],
			effects: [
				{
					type: 'collab_effect',
					text: 'ハジけるアソビの渦\n自分のアーカイブにギフトを持つホロメンが3枚以上あるなら、相手のセンターホロメンかコラボホロメンに特殊ダメージ20を与える。'
				},
				{ type: 'arts_1', text: '最高の非日常へ　40' }
			],
			officialId: 3047,
			officialName: '熱千めら',
			officialImage: '/wp-content/images/cardlist/hSD21/hSD21-005_U.png',
			illustrator: 'gaha'
		},
		{
			set: 'hsd21',
			setLabel: 'hSD21',
			rarity: 'R',
			number: 'hSD21-006',
			isReprint: false,
			isErrata: false,
			name: '熱千めら',
			nameEn: 'Achichi Mela',
			talents: ['mela'],
			colors: ['purple'],
			url: 'https://hololive-official-cardgame.com/cardlist/?id=3048',
			image:
				'https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD21/hSD21-006_R.png',
			imagePath: 'hSD21/hSD21-006_R.webp',
			cardType: 'holomem',
			cardSubType: null,
			isLimited: false,
			tags: ['#アソビ★まわり隊！'],
			hp: 160,
			bloomLevel: '1st',
			batonPass: ['colorless'],
			effects: [
				{
					type: 'gift',
					text: 'ご利益パワー\nこのホロメンがダウンした時、このホロメンのエール1～2枚を選び、自分の他のホロメンに割り振って付け替えられる。'
				},
				{ type: 'arts_1', text: '火消しの本領発揮じゃ！　60' }
			],
			officialId: 3048,
			officialName: '熱千めら',
			officialImage: '/wp-content/images/cardlist/hSD21/hSD21-006_R.png',
			illustrator: '梅之シイ'
		},
		{
			set: 'hsd21',
			setLabel: 'hSD21',
			rarity: 'RR',
			number: 'hSD21-007',
			isReprint: false,
			isErrata: false,
			name: '熱千めら',
			nameEn: 'Achichi Mela',
			talents: ['mela'],
			colors: ['purple'],
			url: 'https://hololive-official-cardgame.com/cardlist/?id=3049',
			image:
				'https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD21/hSD21-007_RR.png',
			imagePath: 'hSD21/hSD21-007_RR.webp',
			cardType: 'holomem',
			cardSubType: null,
			isLimited: false,
			tags: ['#アソビ★まわり隊！'],
			hp: 210,
			bloomLevel: '2nd',
			batonPass: ['colorless', 'colorless'],
			effects: [
				{
					type: 'gift',
					text: '火消しのサラマンダー\nこのホロメンがダウンした時、自分のデッキを2枚引く。'
				},
				{
					type: 'arts_1',
					text: '「ご利益」担当　100+　特攻:黄+50\n自分のアーカイブにギフトを持つホロメンが3枚以上あるなら、このアーツ+50。'
				}
			],
			officialId: 3049,
			officialName: '熱千めら',
			officialImage: '/wp-content/images/cardlist/hSD21/hSD21-007_RR.png',
			illustrator: 'TOH.'
		},
		{
			set: 'hsd21',
			setLabel: 'hSD21',
			rarity: 'U',
			number: 'hSD21-008',
			isReprint: false,
			isErrata: false,
			name: '熱千めらの拍子木',
			nameEn: "Achichi Mela's Wooden Clappers",
			talents: [],
			colors: ['colorless'],
			url: 'https://hololive-official-cardgame.com/cardlist/?id=3050',
			image:
				'https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD21/hSD21-008_U.png',
			imagePath: 'hSD21/hSD21-008_U.webp',
			cardType: 'support',
			cardSubType: 'tool',
			isLimited: false,
			effects: [
				{
					type: 'ability',
					text: 'このツールが付いている〈熱千めら〉のアーツ+20。\n\n\n\n◆1st以上の〈熱千めら〉に付いていたら能力追加\n\nこのホロメンが相手のホロメンをダウンさせた時、自分のデッキを1枚引き、手札1枚をアーカイブする。\n\n\n\nツールは、自分のホロメン1人につき1枚だけ付けられる。'
				}
			],
			officialId: 3050,
			officialName: '熱千めらの拍子木',
			officialImage: '/wp-content/images/cardlist/hSD21/hSD21-008_U.png',
			illustrator: 'にゃまそ'
		},
		{
			set: 'hsd21',
			setLabel: 'hSD21',
			rarity: 'C',
			number: 'hY04-001',
			isReprint: false,
			isErrata: false,
			name: '青エール',
			nameEn: 'Blue Cheer',
			talents: [],
			colors: ['blue'],
			url: 'https://hololive-official-cardgame.com/cardlist/?id=171',
			image:
				'https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY04-001_C.png',
			imagePath: 'COMMON/hY04-001_C.webp',
			cardType: 'cheer',
			cardSubType: null,
			isLimited: false,
			effects: [],
			officialId: 171,
			officialName: '青エール',
			officialImage: '/wp-content/images/cardlist/COMMON/hY04-001_C.png',
			illustrator: 'はずき'
		},
		{
			set: 'hsd21',
			setLabel: 'hSD21',
			rarity: 'C',
			number: 'hY05-001',
			isReprint: false,
			isErrata: false,
			name: '紫エール',
			nameEn: 'Purple Cheer',
			talents: [],
			colors: ['purple'],
			url: 'https://hololive-official-cardgame.com/cardlist/?id=267',
			image:
				'https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY05-001_C.png',
			imagePath: 'COMMON/hY05-001_C.webp',
			cardType: 'cheer',
			cardSubType: null,
			isLimited: false,
			effects: [],
			officialId: 267,
			officialName: '紫エール',
			officialImage: '/wp-content/images/cardlist/COMMON/hY05-001_C.png',
			illustrator: 'はずき'
		}
	]
};
