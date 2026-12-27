// Card list for set 8th Anniv. Fireworks (1 cards).
// Split out of promo.js

export const cards = {
	set: {
		id: 'pr-8th-anniv-fireworks',
		label: '8th Anniv. Fireworks',
		category: 'promo',
		sort_order: 45,
		name_en: '8th Anniversary Fireworks',
		name_jp: '8周年記念花火',
		color: '#f59e0b',
		release_jp: null,
		release_en: null,
		url: null
	},
	cards: [
		{
			set: 'pr-8th-anniv-fireworks',
			setLabel: '8th Anniv. Fireworks',
			rarity: 'P',
			number: 'hBP03-092',
			isReprint: false,
			isErrata: false,
			name: 'ホロライブ0期生(パラレル/8th Anniversary Fireworks)',
			nameEn: 'hololive 0th Generation (Parallel) (Parallel/8th Anniversary Fireworks)',
			talents: [],
			colors: ['colorless'],
			url: 'https://yuyu-tei.jp/sell/hocg/card/promo-hbp10/10110',
			image: 'https://hololive-cardgame.github.io/cards/cardListImages/hBP03/hBP03-092_P.png',
			imagePath: 'hPR/hBP03-092_P.webp',
			cardType: 'support',
			cardSubType: 'event',
			isLimited: true,
			effects: [
				{
					type: 'ability',
					text: 'This card can only be used if you have 6 or less cards in hand excluding this card.\n\nLook at the top 4 cards of your deck. Reveal any number of holomem with #Gen 0 from among them, and add the revealed holomem to hand. Then, return the remaining cards to the bottom of the deck in any order.\n\nLIMITED：Usable only 1 per turn.'
				}
			],
			officialId: 671,
			officialName: 'hololive Gen 0',
			officialImage: '/wp-content/images/cardlist/hBP03/EN_hBP03-092_U.png',
			illustrator: 'misyune'
		}
	]
};
