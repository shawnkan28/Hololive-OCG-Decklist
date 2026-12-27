// Card list for set 1st Album Ltd. (2 cards).
// Split out of promo.js

export const cards = {
	set: {
		id: 'pr-album1-limited',
		label: '1st Album Ltd.',
		category: 'promo',
		sort_order: 46,
		name_en: '1st Album Limited Edition',
		name_jp: '1stアルバム数量限定版',
		color: '#f59e0b',
		release_jp: null,
		release_en: null,
		url: null
	},
	cards: [
		{
			set: 'pr-album1-limited',
			setLabel: '1st Album Ltd.',
			rarity: 'P',
			number: 'hBP02-008',
			isReprint: false,
			isErrata: false,
			name: '白上フブキ(パラレル/1stアルバム数量限定版)',
			nameEn: 'Shirakami Fubuki (Parallel/1st Album Limited Edition)',
			talents: ['fubuki'],
			colors: ['white'],
			url: 'https://yuyu-tei.jp/sell/hocg/card/promo-hbp10/10018',
			image: 'https://hololive-cardgame.github.io/cards/cardListImages/hBP02/hBP02-008_P.png',
			imagePath: 'hPR/hBP02-008_P.webp',
			cardType: 'holomem',
			cardSubType: null,
			isLimited: false,
			tags: ['#JP', '#Gen', '1', '#GAMERS', '#Kemomimi', '#Painting'],
			hp: 100,
			bloomLevel: 'Debut',
			batonPass: ['colorless'],
			effects: [{ type: 'arts_1', text: 'Kon-Kon Kitsune!　30' }],
			officialId: 308,
			officialName: 'Shirakami Fubuki',
			officialImage: '/wp-content/images/cardlist/hBP02/EN_hBP02-008_C.png',
			illustrator: 'つなかわ'
		},
		{
			set: 'pr-album1-limited',
			setLabel: '1st Album Ltd.',
			rarity: 'P',
			number: 'hBP02-028',
			isReprint: false,
			isErrata: false,
			name: '宝鐘マリン(パラレル/1stアルバム数量限定版)',
			nameEn: 'Houshou Marine (Parallel/1st Album Limited Edition)',
			talents: ['marine'],
			colors: ['red'],
			url: 'https://yuyu-tei.jp/sell/hocg/card/promo-hbp10/10019',
			image: 'https://hololive-cardgame.github.io/cards/cardListImages/hBP02/hBP02-028_P.png',
			imagePath: 'hPR/hBP02-028_P.webp',
			cardType: 'holomem',
			cardSubType: null,
			isLimited: false,
			tags: ['#JP', '#Gen', '3', '#Painting', '#Sea'],
			hp: 100,
			bloomLevel: 'Debut',
			batonPass: ['colorless'],
			effects: [
				{ type: 'arts_1', text: "I'm Houshou Marine, Captain of the Houshou Pirates!　30" }
			],
			officialId: 328,
			officialName: 'Houshou Marine',
			officialImage: '/wp-content/images/cardlist/hBP02/EN_hBP02-028_C.png'
		}
	]
};
