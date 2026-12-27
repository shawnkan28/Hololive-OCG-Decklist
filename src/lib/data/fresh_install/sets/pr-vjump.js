// Card list for set V Jump (4 cards).
// Split out of promo.js

export const cards = {
	set: {
		id: 'pr-vjump',
		label: 'V Jump',
		category: 'promo',
		sort_order: 77,
		name_en: 'V Jump',
		name_jp: 'Vジャンプ',
		color: '#f59e0b',
		release_jp: null,
		release_en: null,
		url: null
	},
	cards: [
		{
			set: 'pr-vjump',
			setLabel: 'V Jump',
			rarity: 'P',
			number: 'hEB01-012',
			isReprint: false,
			isErrata: false,
			name: '宝鐘マリン(パラレル/Vジャンプ)',
			nameEn: 'Houshou Marine (Parallel/V Jump)',
			talents: ['marine'],
			colors: ['blue'],
			url: 'https://yuyu-tei.jp/sell/hocg/card/promo-heb10/10001',
			image: 'https://hololive-cardgame.github.io/cards/cardListImages/hEB01/hEB01-012_P.png',
			imagePath: 'hPR/hEB01-012_P.webp',
			cardType: 'holomem',
			cardSubType: null,
			isLimited: false,
			tags: ['#JP', '#3期生', '#絵', '#海', '#サマー'],
			hp: 120,
			bloomLevel: 'Debut',
			effects: [
				{
					type: 'collab_effect',
					text: '船長と海に行きたいって～？\n自分が後攻で最初のターンなら、自分のデッキから、ブルームエフェクトを持つ〈宝鐘マリン〉1枚を公開し、手札に加える。そしてデッキをシャッフルする。'
				},
				{ type: 'arts_1', text: '船長の水着見せつけちゃうゾ♡　30' }
			]
		},
		{
			set: 'pr-vjump',
			setLabel: 'V Jump',
			rarity: 'P',
			number: 'hBP05-031',
			isReprint: false,
			isErrata: false,
			name: '尾丸ポルカ(パラレル/Vジャンプ)',
			nameEn: 'Omaru Polka (Parallel/V Jump)',
			talents: ['polka'],
			colors: ['red'],
			url: 'https://yuyu-tei.jp/sell/hocg/card/promo-hbp10/10113',
			image: 'https://hololive-cardgame.github.io/cards/cardListImages/hBP05/hBP05-031_P_02.png',
			imagePath: 'hPR/hBP05-031_P_02.webp',
			cardType: 'holomem',
			cardSubType: null,
			isLimited: false,
			tags: ['#JP', '#Gen', '5', '#Kemomimi'],
			hp: 90,
			bloomLevel: 'Debut',
			batonPass: ['colorless'],
			effects: [
				{
					type: 'arts_1',
					text: "Ah, It's a Wonderful Idol Life　30\nIf you went second and it is your first turn, reveal 1 〈Troupe Member〉 from your deck, and add it to hand. Then, shuffle the deck."
				}
			],
			officialId: 1170,
			officialName: 'Omaru Polka',
			officialImage: '/wp-content/images/cardlist/hBP05/EN_hBP05-031_C.png',
			illustrator: '久賀フーナ'
		},
		{
			set: 'pr-vjump',
			setLabel: 'V Jump',
			rarity: 'P',
			number: 'hBP06-022',
			isReprint: false,
			isErrata: false,
			name: '風真いろは(パラレル/Vジャンプ)',
			nameEn: 'Kazama Iroha (Parallel/V Jump)',
			talents: ['iroha'],
			colors: ['green'],
			url: 'https://yuyu-tei.jp/sell/hocg/card/promo-hbp10/10139',
			image: 'https://hololive-cardgame.github.io/cards/cardListImages/hBP06/hBP06-022_P.png',
			imagePath: 'hPR/hBP06-022_P.webp',
			cardType: 'holomem',
			cardSubType: null,
			isLimited: false,
			tags: ['#JP', '#holoX'],
			hp: 140,
			bloomLevel: 'Debut',
			batonPass: ['colorless'],
			effects: [{ type: 'arts_1', text: 'Handmade Charm　10' }],
			officialId: 1407,
			officialName: 'Kazama Iroha',
			officialImage: '/wp-content/images/cardlist/hBP06/EN_hBP06-022_C01.png',
			illustrator: 'うみぼうず'
		},
		{
			set: 'pr-vjump',
			setLabel: 'V Jump',
			rarity: 'P',
			number: 'hBP08-060',
			isReprint: false,
			isErrata: false,
			name: 'FUWAMOCO(パラレル/Vジャンプ)',
			nameEn: 'FUWAMOCO (Parallel/V Jump)',
			talents: ['fuwamoco'],
			colors: ['blue', 'red'],
			url: 'https://yuyu-tei.jp/sell/hocg/card/promo-hbp10/10226',
			image: 'https://hololive-cardgame.github.io/cards/cardListImages/hBP08/hBP08-060_P.png',
			imagePath: 'hPR/hBP08-060_P.webp',
			cardType: 'holomem',
			cardSubType: null,
			isLimited: false,
			tags: ['#EN', '#Advent', '#ケモミミ'],
			hp: 170,
			bloomLevel: '1st',
			batonPass: ['colorless'],
			effects: [
				{
					type: 'arts_1',
					text: 'いっしょういっしょ♡　50\n自分の推しホロメンが青の〈FUWAMOCO〉なら、自分のデッキの上から1枚をホロパワーにする。'
				}
			],
			officialId: 2263,
			officialName: 'FUWAMOCO',
			officialImage: '/wp-content/images/cardlist/hBP08/hBP08-060_R.png',
			illustrator: '兎未枝'
		}
	]
};
