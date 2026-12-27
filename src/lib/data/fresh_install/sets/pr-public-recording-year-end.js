// Card list for set Year-end Recording (1 cards).
// Split out of promo.js

export const cards = {
	set: {
		id: 'pr-public-recording-year-end',
		label: 'Year-end Recording',
		category: 'promo',
		sort_order: 72,
		name_en: 'Public Recording Year-end Special',
		name_jp: '公開収録 年末スペシャル',
		color: '#f59e0b',
		release_jp: null,
		release_en: null,
		url: null
	},
	cards: [
		{
			set: 'pr-public-recording-year-end',
			setLabel: 'Year-end Recording',
			rarity: 'P',
			number: 'hPR-002',
			isReprint: false,
			isErrata: false,
			name: 'ReGLOSS(パラレル/公開録音年末スペシャル)',
			nameEn: 'ReGLOSS (Parallel/Public Recording Year-end Special)',
			talents: [],
			colors: ['colorless'],
			url: 'https://yuyu-tei.jp/sell/hocg/card/promo-100/10003',
			image: 'https://card.yuyu-tei.jp/hocg/100_140/promo-100/10003.jpg',
			imagePath: 'hPR/hPR-002_P_2.webp',
			cardType: 'support',
			cardSubType: 'event',
			isLimited: true,
			officialName: 'ReGLOSS',
			effects: [
				{
					type: 'ability',
					text: 'このカードは、自分の手札がこのカードを含まずに6枚以下でなければ使えない。\n\n\n\n自分のデッキの上から4枚を見る。その中から、#ReGLOSSを持つホロメンを好きな枚数公開し、公開したホロメンを手札に加える。そして残ったカードを好きな順でデッキの下に戻す。\n\n\n\nLIMITED:ターンに1枚しか使えない。'
				}
			]
		}
	]
};
