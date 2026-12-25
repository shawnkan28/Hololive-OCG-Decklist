// Card list for set hPR (2 cards).
// Promo cards with hPR card numbers (formerly promo.js)

export const cards = {
	set: {
		id: 'hpr',
		label: 'hPR',
		category: 'promo',
		name_en: 'Promotional cards',
		name_jp: 'プロモーションカード',
		color: '#f59e0b',
		release_jp: null,
		release_en: null,
		url: ''
	},
	cards: [
		{
			set: 'hpr',
			setLabel: 'hPR',
			rarity: 'P',
			number: 'hPR-001',
			isReprint: false,
			isErrata: false,
			name: 'さくらみこ',
			nameEn: 'Sakura Miko',
			talents: ['miko'],
			colors: ['colorless'],
			url: 'https://yuyu-tei.jp/sell/hocg/card/promo-100/10001',
			image: 'https://hololive-cardgame.github.io/cards/cardListImages/hPR/hPR-001_P.png',
			cardType: 'holomem',
			cardSubType: null,
			isLimited: false,
			tags: ['#JP', '#0期生', '#歌'],
			hp: 50,
			bloomLevel: 'Spot',
			specialText: '這個成員無法綻放',
			officialName: 'さくらみこ',
			effects: []
		},
		{
			set: 'hpr',
			setLabel: 'hPR',
			rarity: 'P',
			number: 'hPR-002',
			isReprint: false,
			isErrata: false,
			name: 'ReGLOSS',
			nameEn: 'ReGLOSS',
			talents: [],
			colors: [],
			url: 'https://yuyu-tei.jp/sell/hocg/card/promo-100/10002',
			image: 'https://card.yuyu-tei.jp/hocg/100_140/promo-100/10002.jpg',
			cardType: 'support',
			cardSubType: 'event',
			isLimited: true,
			officialName: 'ReGLOSS',
			effects: []
		}
	]
};
