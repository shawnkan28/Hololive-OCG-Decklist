// Card list for set Yoshinoya (2 cards).
// Split out of promo.js

export const cards = {
	set: {
		id: 'pr-yoshinoya',
		label: 'Yoshinoya',
		category: 'promo',
		sort_order: 85,
		name_en: 'Yoshinoya Collaboration',
		name_jp: '吉野家コラボ',
		color: '#f59e0b',
		release_jp: null,
		release_en: null,
		url: null
	},
	cards: [
		{
			set: 'pr-yoshinoya',
			setLabel: 'Yoshinoya',
			rarity: 'P',
			number: 'hBP05-010',
			isReprint: false,
			isErrata: false,
			name: '白銀ノエル(パラレル/吉野家コラボ)',
			nameEn: 'Shirogane Noel (Parallel/Yoshinoya Collab)',
			talents: ['noel'],
			colors: ['white'],
			url: 'https://yuyu-tei.jp/sell/hocg/card/promo-hbp10/10149',
			image: 'https://hololive-cardgame.github.io/cards/cardListImages/hBP05/hBP05-010_P.png',
			imagePath: 'hPR/hBP05-010_P.webp',
			cardType: 'holomem',
			cardSubType: null,
			isLimited: false,
			tags: ['#JP', '#Gen', '3', '#Alcohol'],
			hp: 140,
			bloomLevel: '1st',
			batonPass: ['colorless'],
			effects: [
				{
					type: 'arts_1',
					text: 'The Power to Survive　20+\nIf you have used 〈Beef Bowl〉 this turn, this Arts gets +30.'
				}
			],
			officialId: 1149,
			officialName: 'Shirogane Noel',
			officialImage: '/wp-content/images/cardlist/hBP05/EN_hBP05-010_U.png',
			illustrator: 'Rosuuri'
		},
		{
			set: 'pr-yoshinoya',
			setLabel: 'Yoshinoya',
			rarity: 'P',
			number: 'hBP05-075',
			isReprint: false,
			isErrata: false,
			name: '牛丼(パラレル/吉野家コラボ)',
			nameEn: 'Gyudon (Parallel) (Parallel/Yoshinoya Collab)',
			talents: [],
			colors: ['colorless'],
			url: 'https://yuyu-tei.jp/sell/hocg/card/promo-hbp10/10150',
			image: 'https://hololive-cardgame.github.io/cards/cardListImages/hBP05/hBP05-075_P.png',
			imagePath: 'hPR/hBP05-075_P.webp',
			cardType: 'support',
			cardSubType: 'event',
			isLimited: false,
			tags: ['#Food'],
			effects: [
				{
					type: 'ability',
					text: 'Choose 1 of your holomem. During this turn, the chosen holomem requires -2 colorless for its baton pass. Restore 20 HP to the chosen holomem.'
				}
			],
			officialId: 1232,
			officialName: 'Beef Bowl',
			officialImage: '/wp-content/images/cardlist/hBP05/EN_hBP05-075_C.png',
			illustrator: 'BISAI'
		}
	]
};
