// Card list for set hSD10 (19 cards).
// Converted from src/lib/data/sets/hsd10.json

export const cards = {
	set: {
		id: 'hsd10',
		label: 'hSD10',
		category: 'start_deck',
		sort_order: 21,
		name_en: 'Start Deck: FLOW GLOW (Oshi Rindo Chihaya)',
		name_jp: '輪堂千速',
		color: '#4caf50',
		release_jp: '2025-11-21',
		release_en: null,
		url: 'https://yuyu-tei.jp/sell/hocg/s/hsd10'
	},
	cards: [
		{
			set: 'hsd10',
			setLabel: 'hSD10',
			rarity: 'OSR',
			number: 'hSD10-001',
			isReprint: false,
			isErrata: false,
			name: '輪堂千速',
			nameEn: 'Wado Chisato',
			talents: ['chisato'],
			colors: ['green'],
			url: 'https://yuyu-tei.jp/sell/hocg/card/hsd10/10001',
			image: 'https://hololive-cardgame.github.io/cards/cardListImages/hSD10/hSD10-001_OSR.png',
			cardType: 'oshi',
			cardSubType: null,
			isLimited: false,
			life: 5,
			effects: [
				{
					type: 'oshi_skill',
					text: '[ホロパワー:-2]エンジン全開！レッツゴー！[ターンに1回]このターンに自分のホロメンがBloomしていたなら、このターンの間、自分のステージの#FLOW GLOWを持つホロメン1人のアーツ+30。'
				},
				{
					type: 'sp_oshi_skill',
					text: '[ホロパワー:-2]向こう側の景色を見に行かない？[ゲームに1回]自分のエールデッキの上から1枚を自分のホロメンに送る。その後、自分の#FLOW GLOWを持つホロメン1人を選ぶ。このターンの間、選んだホロメンのエール1枚につき、選んだホロメンのアーツ+20。'
				}
			],
			officialId: 1456,
			officialName: '輪堂千速',
			officialImage: '/wp-content/images/cardlist/hSD10/hSD10-001_OSR.png',
			illustrator: '株式会社スタジオヴィガ'
		},
		{
			set: 'hsd10',
			setLabel: 'hSD10',
			rarity: 'RR',
			number: 'hSD10-006',
			isReprint: false,
			isErrata: false,
			name: '輪堂千速',
			nameEn: 'Wado Chisato',
			talents: ['chisato'],
			colors: ['green'],
			url: 'https://yuyu-tei.jp/sell/hocg/card/hsd10/10006',
			image: 'https://hololive-cardgame.github.io/cards/cardListImages/hSD10/hSD10-006_RR.png',
			cardType: 'holomem',
			cardSubType: null,
			isLimited: false,
			tags: ['#DEV_IS', '#FLOW GLOW'],
			hp: 200,
			bloomLevel: '2nd',
			batonPass: ['colorless'],
			effects: [
				{
					type: 'arts_1',
					text: '鼓動の操縦者　80+\nこのターンに自分のホロメンがBloomしていたなら、このアーツ+50。'
				},
				{
					type: 'arts_2',
					text: 'アクセラビートブレイズ　140\nこのアーツで相手のセンターホロメンをダウンさせた時、与えたダメージが残りHPをオーバーしていたなら、オーバーしたダメージ30につき、自分のエールデッキの上から1枚を自分のバックホロメン1人に送る。'
				}
			],
			officialId: 1461,
			officialName: '輪堂千速',
			officialImage: '/wp-content/images/cardlist/hSD10/hSD10-006_RR.png',
			illustrator: '株式会社スタジオヴィガ'
		},
		{
			set: 'hsd10',
			setLabel: 'hSD10',
			rarity: 'RR',
			number: 'hSD10-009',
			isReprint: false,
			isErrata: false,
			name: '綺々羅々ヴィヴィ',
			nameEn: 'Kikirara Vivi',
			talents: ['vivi'],
			colors: ['purple'],
			url: 'https://yuyu-tei.jp/sell/hocg/card/hsd10/10009',
			image: 'https://hololive-cardgame.github.io/cards/cardListImages/hSD10/hSD10-009_RR.png',
			cardType: 'holomem',
			cardSubType: null,
			isLimited: false,
			tags: ['#DEV_IS', '#FLOW GLOW'],
			hp: 200,
			bloomLevel: '2nd',
			batonPass: ['colorless'],
			effects: [
				{
					type: 'arts_1',
					text: 'ヴィジランスヴィーナス　80+\n相手の手札1枚につき、このアーツ+10。'
				}
			],
			officialId: 1464,
			officialName: '綺々羅々ヴィヴィ',
			officialImage: '/wp-content/images/cardlist/hSD10/hSD10-009_RR.png',
			illustrator: '株式会社スタジオヴィガ'
		},
		{
			set: 'hsd10',
			setLabel: 'hSD10',
			rarity: 'RR',
			number: 'hSD10-010',
			isReprint: false,
			isErrata: false,
			name: '響咲リオナ',
			nameEn: 'Hizuka Riona',
			talents: ['riona'],
			colors: ['colorless'],
			url: 'https://yuyu-tei.jp/sell/hocg/card/hsd10/10010',
			image: 'https://hololive-cardgame.github.io/cards/cardListImages/hSD10/hSD10-010_RR.png',
			cardType: 'holomem',
			cardSubType: null,
			isLimited: false,
			tags: ['#DEV_IS', '#FLOW GLOW'],
			hp: 170,
			bloomLevel: 'Spot',
			effects: [
				{
					type: 'arts_1',
					text: 'RIONA IN DA HOUSE～!　50+\n自分のステージに#FLOW GLOWを持つ2nd以上のホロメンがいるなら、このアーツ+30。'
				},
				{ type: 'extra', text: 'このホロメンはBloomできない' }
			],
			officialId: 1465,
			officialName: '響咲リオナ',
			officialImage: '/wp-content/images/cardlist/hSD10/hSD10-010_RR.png',
			illustrator: '株式会社スタジオヴィガ'
		},
		{
			set: 'hsd10',
			setLabel: 'hSD10',
			rarity: 'U',
			number: 'hSD10-004',
			isReprint: false,
			isErrata: false,
			name: '輪堂千速',
			nameEn: 'Wado Chisato',
			talents: ['chisato'],
			colors: ['green'],
			url: 'https://yuyu-tei.jp/sell/hocg/card/hsd10/10004',
			image: 'https://hololive-cardgame.github.io/cards/cardListImages/hSD10/hSD10-004_U.png',
			cardType: 'holomem',
			cardSubType: null,
			isLimited: false,
			tags: ['#DEV_IS', '#FLOW GLOW'],
			hp: 150,
			bloomLevel: '1st',
			batonPass: ['colorless'],
			effects: [
				{
					type: 'arts_1',
					text: 'パワフルな運転手だよ！　50\n自分のステージに#FLOW GLOWを持つホロメンが3人以上いるなら、自分のエールデッキの上から1枚を自分のバックホロメンに送れる。'
				}
			],
			officialId: 1459,
			officialName: '輪堂千速',
			officialImage: '/wp-content/images/cardlist/hSD10/hSD10-004_U.png',
			illustrator: '猫山 桜梨'
		},
		{
			set: 'hsd10',
			setLabel: 'hSD10',
			rarity: 'U',
			number: 'hSD10-005',
			isReprint: false,
			isErrata: false,
			name: '輪堂千速',
			nameEn: 'Wado Chisato',
			talents: ['chisato'],
			colors: ['green'],
			url: 'https://yuyu-tei.jp/sell/hocg/card/hsd10/10005',
			image: 'https://hololive-cardgame.github.io/cards/cardListImages/hSD10/hSD10-005_U.png',
			cardType: 'holomem',
			cardSubType: null,
			isLimited: false,
			tags: ['#DEV_IS', '#FLOW GLOW'],
			hp: 160,
			bloomLevel: '1st',
			batonPass: ['colorless'],
			effects: [
				{
					type: 'arts_1',
					text: '行きます！！！！　20+\nこのターンに自分のホロメンがBloomしていたなら、このターンの間、自分のステージの〈輪堂千速〉1人のアーツ+20。'
				}
			],
			officialId: 1460,
			officialName: '輪堂千速',
			officialImage: '/wp-content/images/cardlist/hSD10/hSD10-005_U.png',
			illustrator: 'トリダモノ'
		},
		{
			set: 'hsd10',
			setLabel: 'hSD10',
			rarity: 'U',
			number: 'hSD10-011',
			isReprint: false,
			isErrata: false,
			name: 'WHAT’S UP!!!!! KEEEEEP GROWING!!!!!',
			nameEn: 'WHAT’S UP!!!!! KEEEEEP GROWING!!!!!',
			talents: [],
			colors: ['colorless'],
			url: 'https://yuyu-tei.jp/sell/hocg/card/hsd10/10011',
			image: 'https://hololive-cardgame.github.io/cards/cardListImages/hSD10/hSD10-011_U.png',
			cardType: 'support',
			cardSubType: 'event',
			isLimited: true,
			effects: [
				{
					type: 'ability',
					text: 'このカードは、自分のステージのホロメン全員が#FLOW GLOWを持つホロメンでなければ使えない。\n\n自分のアーカイブのエール3枚を選び、自分のセンターホロメンとコラボホロメンに割り振って送る。ただし、ホロメン1人に送る枚数は2枚まで。\n\nLIMITED:ターンに1枚しか使えない。'
				}
			],
			officialId: 1466,
			officialName: "WHAT'S UP!!!!! KEEEEEP GROWING!!!!!",
			officialImage: '/wp-content/images/cardlist/hSD10/hSD10-011_U.png',
			illustrator: 'おぐち'
		},
		{
			set: 'hsd10',
			setLabel: 'hSD10',
			rarity: 'U',
			number: 'hSD10-012',
			isReprint: false,
			isErrata: false,
			name: 'FLOW GLOW',
			nameEn: 'FLOW GLOW',
			talents: [],
			colors: ['colorless'],
			url: 'https://yuyu-tei.jp/sell/hocg/card/hsd10/10012',
			image: 'https://hololive-cardgame.github.io/cards/cardListImages/hSD10/hSD10-012_U.png',
			cardType: 'support',
			cardSubType: 'event',
			isLimited: true,
			effects: [
				{
					type: 'ability',
					text: 'このカードは、自分の手札がこのカードを含まずに6枚以下でなければ使えない。\n\n自分のデッキの上から4枚を見る。その中から、#FLOW GLOWを持つホロメンを好きな枚数公開し、公開したホロメンを手札に加える。そして残ったカードを好きな順でデッキの下に戻す。\n\nLIMITED:ターンに1枚しか使えない。'
				}
			],
			officialId: 1467,
			officialName: 'FLOW GLOW',
			officialImage: '/wp-content/images/cardlist/hSD10/hSD10-012_U.png',
			illustrator: '𝘧𝘳𝘦𝘯𝘨'
		},
		{
			set: 'hsd10',
			setLabel: 'hSD10',
			rarity: 'C',
			number: 'hSD10-002',
			isReprint: false,
			isErrata: false,
			name: '輪堂千速',
			nameEn: 'Wado Chisato',
			talents: ['chisato'],
			colors: ['green'],
			url: 'https://yuyu-tei.jp/sell/hocg/card/hsd10/10002',
			image: 'https://hololive-cardgame.github.io/cards/cardListImages/hSD10/hSD10-002_C.png',
			cardType: 'holomem',
			cardSubType: null,
			isLimited: false,
			tags: ['#DEV_IS', '#FLOW GLOW'],
			hp: 110,
			bloomLevel: 'Debut',
			batonPass: ['colorless'],
			effects: [
				{ type: 'arts_1', text: 'はじまりんど～～～！　30' },
				{ type: 'extra', text: 'このホロメンはデッキに何枚でも入れられる' }
			],
			officialId: 1457,
			officialName: '輪堂千速',
			officialImage: '/wp-content/images/cardlist/hSD10/hSD10-002_C.png',
			illustrator: 'おげげ'
		},
		{
			set: 'hsd10',
			setLabel: 'hSD10',
			rarity: 'C',
			number: 'hSD10-003',
			isReprint: false,
			isErrata: false,
			name: '輪堂千速',
			nameEn: 'Wado Chisato',
			talents: ['chisato'],
			colors: ['green'],
			url: 'https://yuyu-tei.jp/sell/hocg/card/hsd10/10003',
			image: 'https://hololive-cardgame.github.io/cards/cardListImages/hSD10/hSD10-003_C.png',
			cardType: 'holomem',
			cardSubType: null,
			isLimited: false,
			tags: ['#DEV_IS', '#FLOW GLOW'],
			hp: 170,
			bloomLevel: '1st',
			batonPass: ['colorless'],
			effects: [
				{ type: 'arts_1', text: 'エンジン全開 演じない自然体　30' },
				{ type: 'arts_2', text: '全身全霊 越えてく限界　80' }
			],
			officialId: 1458,
			officialName: '輪堂千速',
			officialImage: '/wp-content/images/cardlist/hSD10/hSD10-003_C.png',
			illustrator: 'Whoami'
		},
		{
			set: 'hsd10',
			setLabel: 'hSD10',
			rarity: 'C',
			number: 'hSD10-007',
			isReprint: false,
			isErrata: false,
			name: '綺々羅々ヴィヴィ',
			nameEn: 'Kikirara Vivi',
			talents: ['vivi'],
			colors: ['purple'],
			url: 'https://yuyu-tei.jp/sell/hocg/card/hsd10/10007',
			image: 'https://hololive-cardgame.github.io/cards/cardListImages/hSD10/hSD10-007_C.png',
			cardType: 'holomem',
			cardSubType: null,
			isLimited: false,
			tags: ['#DEV_IS', '#FLOW GLOW'],
			hp: 120,
			bloomLevel: 'Debut',
			batonPass: ['colorless'],
			effects: [
				{ type: 'arts_1', text: 'ん〜〜〜〜〜ッヴィヴィ〜！　20' },
				{ type: 'extra', text: 'このホロメンはデッキに何枚でも入れられる' }
			],
			officialId: 1462,
			officialName: '綺々羅々ヴィヴィ',
			officialImage: '/wp-content/images/cardlist/hSD10/hSD10-007_C.png',
			illustrator: 'おげげ'
		},
		{
			set: 'hsd10',
			setLabel: 'hSD10',
			rarity: 'C',
			number: 'hSD10-008',
			isReprint: false,
			isErrata: false,
			name: '綺々羅々ヴィヴィ',
			nameEn: 'Kikirara Vivi',
			talents: ['vivi'],
			colors: ['purple'],
			url: 'https://yuyu-tei.jp/sell/hocg/card/hsd10/10008',
			image: 'https://hololive-cardgame.github.io/cards/cardListImages/hSD10/hSD10-008_C.png',
			cardType: 'holomem',
			cardSubType: null,
			isLimited: false,
			tags: ['#DEV_IS', '#FLOW GLOW'],
			hp: 130,
			bloomLevel: '1st',
			batonPass: ['colorless'],
			effects: [{ type: 'arts_1', text: 'そこに愛はあるんや！　30' }],
			officialId: 1463,
			officialName: '綺々羅々ヴィヴィ',
			officialImage: '/wp-content/images/cardlist/hSD10/hSD10-008_C.png',
			illustrator: 'nonco'
		},
		{
			set: 'hsd10',
			setLabel: 'hSD10',
			rarity: 'C',
			number: 'hSD10-013',
			isReprint: false,
			isErrata: false,
			name: 'ふぐ太郎',
			nameEn: 'Fugutarou',
			talents: [],
			colors: ['colorless'],
			url: 'https://yuyu-tei.jp/sell/hocg/card/hsd10/10013',
			image: 'https://hololive-cardgame.github.io/cards/cardListImages/hSD10/hSD10-013_C.png',
			cardType: 'support',
			cardSubType: 'tool',
			isLimited: false,
			effects: [
				{
					type: 'ability',
					text: 'このツールが付いている#FLOW GLOWを持つホロメンのアーツ+10。\n\n ◆#FLOW GLOWを持つホロメンに付いていたら能力追加\n\n 自分のエンドステップが開始する時、このターンにこのホロメンがアーツを使っていたなら使える:自分のデッキから、#FLOW GLOWを持つ[DebutホロメンかSpotホロメン]1枚を公開し、ステージに出す。そしてデッキをシャッフルする。その後、このホロメンに付いている〈ふぐ太郎〉1枚をデッキの下に戻す。\n\n ツールは、自分のホロメン1人につき1枚だけ付けられる。'
				}
			],
			officialId: 1468,
			officialName: 'ふぐ太郎',
			officialImage: '/wp-content/images/cardlist/hBP07/hSD10-013_02_C.png',
			illustrator: 'さかなへん'
		},
		{
			set: 'hsd10',
			setLabel: 'hSD10',
			rarity: 'C',
			number: 'hBP01-104',
			isReprint: true,
			isErrata: false,
			name: 'ふつうのパソコン',
			nameEn: 'Regular PC',
			talents: [],
			colors: ['colorless'],
			url: 'https://yuyu-tei.jp/sell/hocg/card/hbp01/10124',
			image: 'https://hololive-cardgame.github.io/cards/cardListImages/hBP01/hBP01-104_C.png',
			cardType: 'support',
			cardSubType: 'item',
			isLimited: false,
			effects: [
				{
					type: 'ability',
					text: 'Reveal 1 Debut holomem from your deck, and place it on Stage. Then, shuffle the deck.'
				}
			],
			officialId: 18,
			officialName: 'Normal PC',
			officialImage: '/wp-content/images/cardlist/COMMON/EN_hBP01-104_C.png',
			illustrator: 'JinArt KABAKURA'
		},
		{
			set: 'hsd10',
			setLabel: 'hSD10',
			rarity: 'C',
			number: 'hBP02-077',
			isReprint: true,
			isErrata: false,
			name: 'レトロパソコン',
			nameEn: 'Retro PC',
			talents: [],
			colors: ['colorless'],
			url: 'https://yuyu-tei.jp/sell/hocg/card/hbp02/10154',
			image: 'https://hololive-cardgame.github.io/cards/cardListImages/hBP02/hBP02-077_C.png',
			cardType: 'support',
			cardSubType: 'item',
			isLimited: true,
			effects: [
				{
					type: 'ability',
					text: 'This card can only be used if your life is 3 or less.\n\nReturn 1 holomem from your archive to hand.\n\nLIMITED：Usable only 1 per turn.'
				}
			],
			officialId: 377,
			officialName: 'Retro PC',
			officialImage: '/wp-content/images/cardlist/hBP02/EN_hBP02-077_C.png',
			illustrator: 'はずき'
		},
		{
			set: 'hsd10',
			setLabel: 'hSD10',
			rarity: 'C',
			number: 'hSD01-016',
			isReprint: true,
			isErrata: false,
			name: '春先のどか',
			nameEn: 'Harusaki Nodoka',
			talents: [],
			colors: ['colorless'],
			url: 'https://yuyu-tei.jp/sell/hocg/card/hsd01/10016',
			image: 'https://hololive-cardgame.github.io/cards/cardListImages/hSD01/hSD01-016_C.png',
			cardType: 'support',
			cardSubType: 'staff',
			isLimited: true,
			effects: [
				{
					type: 'ability',
					text: 'Draw 3 cards from your deck.\n\nLIMITED：Usable only 1 per turn.'
				}
			],
			officialId: 16,
			officialName: 'Harusaki Nodoka',
			officialImage: '/wp-content/images/cardlist/hSD01/EN_hSD01-016_C.png',
			illustrator: 'Yoshimo'
		},
		{
			set: 'hsd10',
			setLabel: 'hSD10',
			rarity: 'C',
			number: 'hSD01-017',
			isReprint: true,
			isErrata: false,
			name: 'マネちゃん',
			nameEn: 'Manager-chan',
			talents: [],
			colors: ['colorless'],
			url: 'https://yuyu-tei.jp/sell/hocg/card/hsd01/10017',
			image: 'https://hololive-cardgame.github.io/cards/cardListImages/hSD01/hSD01-017_C.png',
			cardType: 'support',
			cardSubType: 'staff',
			isLimited: true,
			effects: [
				{
					type: 'ability',
					text: 'This card can only be used if you have 1 or more cards in hand excluding this card.\n\nReturn all of the cards in your hand to the deck and shuffle it. Then, draw 5 cards from your deck.\n\nLIMITED：Usable only 1 per turn.'
				}
			],
			officialId: 17,
			officialName: 'Manager-chan',
			officialImage: '/wp-content/images/cardlist/hSD01/EN_hSD01-017_C.png',
			illustrator: '株式会社HIKE / Trigono'
		},
		{
			set: 'hsd10',
			setLabel: 'hSD10',
			rarity: 'C',
			number: 'hY02-001',
			isReprint: false,
			isErrata: false,
			name: '緑エール',
			nameEn: 'Green Cheer',
			talents: [],
			colors: ['green'],
			url: 'https://yuyu-tei.jp/sell/hocg/card/yell01/10002',
			image: 'https://hololive-cardgame.github.io/cards/cardListImages/hY0/hY02-001_C.png',
			cardType: 'cheer',
			cardSubType: null,
			isLimited: false,
			effects: []
		},
		{
			set: 'hsd10',
			setLabel: 'hSD10',
			rarity: 'C',
			number: 'hY05-001',
			isReprint: false,
			isErrata: false,
			name: '紫エール',
			nameEn: 'Purple Cheer',
			talents: [],
			colors: ['purple'],
			url: 'https://yuyu-tei.jp/sell/hocg/card/yell01/10006',
			image: 'https://hololive-cardgame.github.io/cards/cardListImages/hY0/hY05-001_C.png',
			cardType: 'cheer',
			cardSubType: null,
			isLimited: false,
			effects: []
		}
	]
};
