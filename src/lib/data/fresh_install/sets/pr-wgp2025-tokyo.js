// Card list for set WGP2025 Tokyo (1 cards).
// Split out of promo.js

export const cards = {
	set: {
		id: 'pr-wgp2025-tokyo',
		label: 'WGP2025 Tokyo',
		category: 'promo',
		sort_order: 84,
		name_en: 'WGP2025 in Tokyo',
		name_jp: 'WGP2025 in 東京',
		color: '#f59e0b',
		release_jp: null,
		release_en: null,
		url: null
	},
	cards: [
		{
			set: 'pr-wgp2025-tokyo',
			setLabel: 'WGP2025 Tokyo',
			rarity: 'P',
			number: 'hBP01-108',
			isReprint: false,
			isErrata: false,
			name: 'じゃあ敵だね(パラレル/WGP2025 in 東京)',
			nameEn: "Then You're the Enemy (Parallel/WGP2025 in Tokyo)",
			talents: [],
			colors: ['colorless'],
			url: 'https://yuyu-tei.jp/sell/hocg/card/promo-hbp10/10076',
			image: 'https://hololive-cardgame.github.io/cards/cardListImages/hBP01/hBP01-108_P.png',
			imagePath: 'hPR/hBP01-108_P.webp',
			cardType: 'support',
			cardSubType: 'event',
			isLimited: true,
			effects: [
				{
					type: 'ability',
					text: "Swap your opponent's center holomem with 1 back holomem.\n\nLIMITED：Usable only 1 per turn."
				}
			],
			officialId: 135,
			officialName: 'So, That Makes You My Enemy',
			officialImage: '/wp-content/images/cardlist/hBP01/EN_hBP01-108_U.png'
		}
	]
};
