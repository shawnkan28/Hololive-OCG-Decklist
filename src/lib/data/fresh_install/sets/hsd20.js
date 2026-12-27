// Card list for set hSD20 (20 cards).
// Added from the official card list (https://hololive-official-cardgame.com/cardlist/cardsearch/?expansion=hSD20).

export const cards = {
	set: {
		id: 'hsd20',
		label: 'hSD20',
		category: 'start_deck',
		sort_order: 31,
		name_en: 'Start Deck: Asobi Mawari Tai Oshi Hyakuto Kyoko',
		name_jp: 'スタートデッキ アソビ★まわり隊！推し 百灯キョーコ',
		color: '#e23d3d',
		release_jp: '2026-10-30',
		release_en: null,
		url: 'https://hololive-official-cardgame.com/products_detail/sd_kyoko-mela/'
	},
	cards: [
		{
			set: 'hsd20',
			setLabel: 'hSD20',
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
			set: 'hsd20',
			setLabel: 'hSD20',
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
			set: 'hsd20',
			setLabel: 'hSD20',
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
			set: 'hsd20',
			setLabel: 'hSD20',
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
			set: 'hsd20',
			setLabel: 'hSD20',
			rarity: 'OSR',
			number: 'hSD20-001',
			isReprint: false,
			isErrata: false,
			name: '百灯キョーコ',
			nameEn: 'Hyakuto Kyoko',
			talents: ['kyoko'],
			colors: ['red'],
			url: 'https://hololive-official-cardgame.com/cardlist/?id=3028',
			image:
				'https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD20/hSD20-001_OSR.png',
			imagePath: 'hSD20/hSD20-001_OSR.webp',
			cardType: 'oshi',
			cardSubType: null,
			isLimited: false,
			life: 5,
			effects: [
				{
					type: 'stage_skill',
					text: '広がる情熱自分のホロメンがコラボした時、自分のセンターが〈百灯キョーコ〉なら、自分のエールデッキの上から1枚を自分のコラボホロメンに送る。'
				},
				{
					type: 'oshi_skill',
					text: '[ホロパワー:-3]ヒーローポリス疾走！[ターンに1回]相手のDebut以外の[センターホロメンとコラボホロメン]に、自分のステージのエール1枚につき、特殊ダメージ10を与える。'
				}
			],
			officialId: 3028,
			officialName: '百灯キョーコ',
			officialImage: '/wp-content/images/cardlist/hSD20/hSD20-001_OSR.png',
			illustrator: '耳ン'
		},
		{
			set: 'hsd20',
			setLabel: 'hSD20',
			rarity: 'C',
			number: 'hSD20-002',
			isReprint: false,
			isErrata: false,
			name: '百灯キョーコ',
			nameEn: 'Hyakuto Kyoko',
			talents: ['kyoko'],
			colors: ['red'],
			url: 'https://hololive-official-cardgame.com/cardlist/?id=3029',
			image:
				'https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD20/hSD20-002_C.png',
			imagePath: 'hSD20/hSD20-002_C.webp',
			cardType: 'holomem',
			cardSubType: null,
			isLimited: false,
			tags: ['#アソビ★まわり隊！'],
			hp: 130,
			bloomLevel: 'Debut',
			batonPass: ['colorless'],
			effects: [
				{
					type: 'arts_1',
					text: '笑顔にさせちゃっていいですか！？？　20+\n[センターポジション限定]自分のステージにエールが2枚以上あるなら、このアーツ+20。'
				},
				{ type: 'extra', text: 'このホロメンはデッキに何枚でも入れられる' }
			],
			officialId: 3029,
			officialName: '百灯キョーコ',
			officialImage: '/wp-content/images/cardlist/hSD20/hSD20-002_C.png'
		},
		{
			set: 'hsd20',
			setLabel: 'hSD20',
			rarity: 'U',
			number: 'hSD20-003',
			isReprint: false,
			isErrata: false,
			name: '百灯キョーコ',
			nameEn: 'Hyakuto Kyoko',
			talents: ['kyoko'],
			colors: ['red'],
			url: 'https://hololive-official-cardgame.com/cardlist/?id=3030',
			image:
				'https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD20/hSD20-003_U.png',
			imagePath: 'hSD20/hSD20-003_U.webp',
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
					text: '即集合！\n自分が後攻で最初のターンなら、自分のデッキから、[#アソビ★まわり隊！を持つDebutホロメンと1st〈百灯キョーコ〉]1枚ずつを公開し、手札に加える。そしてデッキをシャッフルする。'
				},
				{ type: 'arts_1', text: 'ドンチャン大騒ぎの始まり　20' }
			],
			officialId: 3030,
			officialName: '百灯キョーコ',
			officialImage: '/wp-content/images/cardlist/hSD20/hSD20-003_U.png',
			illustrator: '兎未枝'
		},
		{
			set: 'hsd20',
			setLabel: 'hSD20',
			rarity: 'C',
			number: 'hSD20-004',
			isReprint: false,
			isErrata: false,
			name: '百灯キョーコ',
			nameEn: 'Hyakuto Kyoko',
			talents: ['kyoko'],
			colors: ['red'],
			url: 'https://hololive-official-cardgame.com/cardlist/?id=3031',
			image:
				'https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD20/hSD20-004_C.png',
			imagePath: 'hSD20/hSD20-004_C.webp',
			cardType: 'holomem',
			cardSubType: null,
			isLimited: false,
			tags: ['#アソビ★まわり隊！'],
			hp: 180,
			bloomLevel: '1st',
			batonPass: ['colorless'],
			effects: [
				{ type: 'arts_1', text: '出勤準備完了！　60' },
				{ type: 'arts_2', text: '拡声器いらずのビッグボイス　140' }
			],
			officialId: 3031,
			officialName: '百灯キョーコ',
			officialImage: '/wp-content/images/cardlist/hSD20/hSD20-004_C.png',
			illustrator: '鉢谷ナギ'
		},
		{
			set: 'hsd20',
			setLabel: 'hSD20',
			rarity: 'U',
			number: 'hSD20-005',
			isReprint: false,
			isErrata: false,
			name: '百灯キョーコ',
			nameEn: 'Hyakuto Kyoko',
			talents: ['kyoko'],
			colors: ['red'],
			url: 'https://hololive-official-cardgame.com/cardlist/?id=3032',
			image:
				'https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD20/hSD20-005_U.png',
			imagePath: 'hSD20/hSD20-005_U.webp',
			cardType: 'holomem',
			cardSubType: null,
			isLimited: false,
			tags: ['#アソビ★まわり隊！'],
			hp: 150,
			bloomLevel: '1st',
			batonPass: ['colorless'],
			effects: [
				{
					type: 'bloom_effect',
					text: '差し伸べる手\n自分のステージの#アソビ★まわり隊！を持つホロメン1人を選ぶ。このターンの間、選んだホロメンのアーツ+20。'
				},
				{ type: 'arts_1', text: '考えるより先に動く　30' }
			],
			officialId: 3032,
			officialName: '百灯キョーコ',
			officialImage: '/wp-content/images/cardlist/hSD20/hSD20-005_U.png',
			illustrator: 'TOH.'
		},
		{
			set: 'hsd20',
			setLabel: 'hSD20',
			rarity: 'R',
			number: 'hSD20-006',
			isReprint: false,
			isErrata: false,
			name: '百灯キョーコ',
			nameEn: 'Hyakuto Kyoko',
			talents: ['kyoko'],
			colors: ['red'],
			url: 'https://hololive-official-cardgame.com/cardlist/?id=3033',
			image:
				'https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD20/hSD20-006_R.png',
			imagePath: 'hSD20/hSD20-006_R.webp',
			cardType: 'holomem',
			cardSubType: null,
			isLimited: false,
			tags: ['#アソビ★まわり隊！'],
			hp: 160,
			bloomLevel: '1st',
			batonPass: ['colorless'],
			effects: [
				{
					type: 'collab_effect',
					text: '誰にだって手を伸ばす！\n自分のステージのエール1枚をアーカイブできる:自分のアーカイブの#アソビ★まわり隊！を持つホロメン1枚を手札に戻す。'
				},
				{
					type: 'arts_1',
					text: '渦巻くハイテンション　50+\n自分のステージにエールが6枚以上あるなら、このアーツ+20。'
				}
			],
			officialId: 3033,
			officialName: '百灯キョーコ',
			officialImage: '/wp-content/images/cardlist/hSD20/hSD20-006_R.png',
			illustrator: '宮波'
		},
		{
			set: 'hsd20',
			setLabel: 'hSD20',
			rarity: 'RR',
			number: 'hSD20-007',
			isReprint: false,
			isErrata: false,
			name: '百灯キョーコ',
			nameEn: 'Hyakuto Kyoko',
			talents: ['kyoko'],
			colors: ['red'],
			url: 'https://hololive-official-cardgame.com/cardlist/?id=3034',
			image:
				'https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD20/hSD20-007_RR.png',
			imagePath: 'hSD20/hSD20-007_RR.webp',
			cardType: 'holomem',
			cardSubType: null,
			isLimited: false,
			tags: ['#アソビ★まわり隊！'],
			hp: 190,
			bloomLevel: '2nd',
			batonPass: ['colorless', 'colorless'],
			effects: [
				{
					type: 'gift',
					text: '情熱系ヒーローポリス\n[センターポジション限定]自分のコラボホロメンのアーツ+20。'
				},
				{
					type: 'arts_1',
					text: '「最強」担当　150+　特攻:緑+50\n自分のステージにエールが6枚以上あるなら、このアーツ+50。'
				}
			],
			officialId: 3034,
			officialName: '百灯キョーコ',
			officialImage: '/wp-content/images/cardlist/hSD20/hSD20-007_RR.png',
			illustrator: 'gaha'
		},
		{
			set: 'hsd20',
			setLabel: 'hSD20',
			rarity: 'C',
			number: 'hSD20-008',
			isReprint: false,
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
			set: 'hsd20',
			setLabel: 'hSD20',
			rarity: 'U',
			number: 'hSD20-009',
			isReprint: false,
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
			set: 'hsd20',
			setLabel: 'hSD20',
			rarity: 'R',
			number: 'hSD20-010',
			isReprint: false,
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
			set: 'hsd20',
			setLabel: 'hSD20',
			rarity: 'RR',
			number: 'hSD20-011',
			isReprint: false,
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
			set: 'hsd20',
			setLabel: 'hSD20',
			rarity: 'U',
			number: 'hSD20-012',
			isReprint: false,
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
			set: 'hsd20',
			setLabel: 'hSD20',
			rarity: 'U',
			number: 'hSD20-013',
			isReprint: false,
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
			set: 'hsd20',
			setLabel: 'hSD20',
			rarity: 'U',
			number: 'hSD20-014',
			isReprint: false,
			isErrata: false,
			name: '百灯キョーコの拡声器',
			nameEn: "Hyakuto Kyoko's Megaphone",
			talents: [],
			colors: ['colorless'],
			url: 'https://hololive-official-cardgame.com/cardlist/?id=3041',
			image:
				'https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD20/hSD20-014_U.png',
			imagePath: 'hSD20/hSD20-014_U.webp',
			cardType: 'support',
			cardSubType: 'tool',
			isLimited: false,
			effects: [
				{
					type: 'ability',
					text: 'このツールが付いている〈百灯キョーコ〉のアーツ+20。\n\n\n\n◆1st以上の〈百灯キョーコ〉に付いていたら能力追加\n\nこのホロメンが相手のホロメンをダウンさせた時、自分のアーカイブのエール1枚を自分の#アソビ★まわり隊！を持つバックホロメンに送れる。\n\n\n\nツールは、自分のホロメン1人につき1枚だけ付けられる。'
				}
			],
			officialId: 3041,
			officialName: '百灯キョーコの拡声器',
			officialImage: '/wp-content/images/cardlist/hSD20/hSD20-014_U.png',
			illustrator: '那桜'
		},
		{
			set: 'hsd20',
			setLabel: 'hSD20',
			rarity: 'C',
			number: 'hY03-001',
			isReprint: false,
			isErrata: false,
			name: '赤エール',
			nameEn: 'Red Cheer',
			talents: [],
			colors: ['red'],
			url: 'https://hololive-official-cardgame.com/cardlist/?id=170',
			image:
				'https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY03-001_C.png',
			imagePath: 'COMMON/hY03-001_C.webp',
			cardType: 'cheer',
			cardSubType: null,
			isLimited: false,
			effects: [],
			officialId: 170,
			officialName: '赤エール',
			officialImage: '/wp-content/images/cardlist/COMMON/hY03-001_C.png',
			illustrator: 'はずき'
		},
		{
			set: 'hsd20',
			setLabel: 'hSD20',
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
		}
	]
};
