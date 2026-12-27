// Card list for set 1st Anniv. Blooming (2 cards).
// Split out of promo.js

export const cards = {
	set: {
		id: 'pr-1st-anniv-blooming',
		label: '1st Anniv. Blooming',
		category: 'promo',
		sort_order: 44,
		name_en: '1st Anniversary Blooming Memories',
		name_jp: '1周年記念ブルーミングメモリーズ',
		color: '#f59e0b',
		release_jp: null,
		release_en: null,
		url: null
	},
	cards: [
		{
			set: 'pr-1st-anniv-blooming',
			setLabel: '1st Anniv. Blooming',
			rarity: 'P',
			number: 'hBP05-011',
			isReprint: false,
			isErrata: false,
			name: '白銀ノエル(パラレル/1st Anniversary Blooming Memories)',
			nameEn: 'Shirogane Noel (Parallel/1st Anniversary Blooming Memories)',
			talents: ['noel'],
			colors: ['white'],
			url: 'https://yuyu-tei.jp/sell/hocg/card/promo-hbp10/10111',
			image: 'https://hololive-cardgame.github.io/cards/cardListImages/hBP05/hBP05-011_P.png',
			imagePath: 'hPR/hBP05-011_P.webp',
			cardType: 'holomem',
			cardSubType: null,
			isLimited: false,
			tags: ['#JP', '#Gen', '3', '#Alcohol'],
			hp: 150,
			bloomLevel: '1st',
			batonPass: ['colorless'],
			effects: [
				{
					type: 'arts_1',
					text: 'Noel Is Pleased　40+\nThis Arts gets +10 for each differently named holomem with #Gen 3 on your stage.'
				}
			],
			officialId: 1150,
			officialName: 'Shirogane Noel',
			officialImage: '/wp-content/images/cardlist/hBP05/EN_hBP05-011_R.png',
			illustrator: 'スライム'
		},
		{
			set: 'pr-1st-anniv-blooming',
			setLabel: '1st Anniv. Blooming',
			rarity: 'P',
			number: 'hBP05-080',
			isReprint: false,
			isErrata: false,
			name: 'SorAZセレブレーション(パラレル/1st Anniversary Blooming Memories)',
			nameEn: 'SorAZ Celebration (Parallel/Signed) (Parallel/1st Anniversary Blooming Memories)',
			talents: [],
			colors: ['colorless'],
			url: 'https://yuyu-tei.jp/sell/hocg/card/promo-hbp10/10112',
			image: 'https://hololive-cardgame.github.io/cards/cardListImages/hBP05/hBP05-080_P.png',
			imagePath: 'hPR/hBP05-080_P.webp',
			cardType: 'support',
			cardSubType: 'event',
			isLimited: true,
			effects: [
				{
					type: 'ability',
					text: 'Draw 2 cards. Look at the top 5 cards of your deck. Reveal 1 1st holomem from among them, and add it to hand. Then, return the remaining cards to the bottom of the deck in any order.\n\nLIMITED：Usable only 1 per turn.'
				}
			],
			officialId: 1237,
			officialName: 'SorAZ Celebration',
			officialImage: '/wp-content/images/cardlist/hBP05/EN_hBP05-080_U.png',
			illustrator: 'ひょん'
		}
	]
};
