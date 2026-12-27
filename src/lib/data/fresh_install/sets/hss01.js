// Card list for set hSS01 (3 cards).
// Added from the official card list (https://hololive-official-cardgame.com/cardlist/cardsearch/?expansion=hSS01).

export const cards = {
	set: {
		id: 'hss01',
		label: 'hSS01',
		category: 'promo',
		sort_order: 42,
		name_en: 'Christmas Special Set 2026',
		name_jp: 'クリスマススペシャルセット2026',
		color: '#f59e0b',
		release_jp: '2026-10-22',
		release_en: null,
		url: 'https://hololive-official-cardgame.com/products_detail/christmas-special-set-2026/'
	},
	cards: [
		{
			set: 'hss01',
			setLabel: 'hSS01',
			rarity: 'SR',
			number: 'hBP07-065',
			isReprint: true,
			isErrata: false,
			name: 'AZKi(パラレル)',
			nameEn: 'AZKi (Parallel)',
			talents: ['azki'],
			colors: ['purple'],
			url: 'https://hololive-official-cardgame.com/cardlist/?id=3204',
			image:
				'https://hololive-official-cardgame.com/wp-content/images/cardlist/hSS01/hBP07-065_SR.png',
			imagePath: 'hSS01/hBP07-065_SR.webp',
			cardType: 'holomem',
			cardSubType: null,
			isLimited: false,
			tags: ['#JP', '#0期生', '#歌'],
			hp: 190,
			bloomLevel: '1st',
			batonPass: ['colorless'],
			effects: [
				{
					type: 'arts_1',
					text: '盛り上がっていこう！　30\n自分のデッキを1枚引いた後、手札1枚をアーカイブする。'
				},
				{ type: 'arts_2', text: 'みんなの声聞かせてええええええ！！！　120' }
			],
			officialId: 3204,
			officialName: 'AZKi',
			officialImage: '/wp-content/images/cardlist/hSS01/hBP07-065_SR.png',
			illustrator: '砂利さや(か)'
		},
		{
			set: 'hss01',
			setLabel: 'hSS01',
			rarity: 'SR',
			number: 'hEB01-022',
			isReprint: true,
			isErrata: false,
			name: '博衣こより(パラレル)',
			nameEn: 'Hakui Koyori (Parallel)',
			talents: ['koyori'],
			colors: ['yellow'],
			url: 'https://hololive-official-cardgame.com/cardlist/?id=3205',
			image:
				'https://hololive-official-cardgame.com/wp-content/images/cardlist/hSS01/hEB01-022_SR_02.png',
			imagePath: 'hSS01/hEB01-022_SR_02.webp',
			cardType: 'holomem',
			cardSubType: null,
			isLimited: false,
			effects: [
				{
					type: 'bloom_effect',
					text: 'こよが掃除しに来たよ～！\n自分のアーカイブの〈こよりの助手くん〉1～2枚を手札に戻せる。'
				},
				{
					type: 'arts_1',
					text: '助手くん、これ、なぁに？　30+\n自分のステージに2ndホロメンがいるなら、このアーツ+20。'
				}
			],
			officialId: 3205,
			officialName: '博衣こより',
			officialImage: '/wp-content/images/cardlist/hSS01/hEB01-022_SR_02.png',
			illustrator: '砂利さや(か)'
		},
		{
			set: 'hss01',
			setLabel: 'hSS01',
			rarity: 'SR',
			number: 'hBP09-079',
			isReprint: true,
			isErrata: false,
			name: '雪花ラミィ(パラレル)',
			nameEn: 'Yukihana Lamy (Parallel)',
			talents: ['lamy'],
			colors: ['yellow'],
			url: 'https://hololive-official-cardgame.com/cardlist/?id=3206',
			image:
				'https://hololive-official-cardgame.com/wp-content/images/cardlist/hSS01/hBP09-079_SR.png',
			imagePath: 'hSS01/hBP09-079_SR.webp',
			cardType: 'holomem',
			cardSubType: null,
			isLimited: false,
			tags: ['#JP', '#5期生', '#ハーフエルフ', '#お酒'],
			hp: 160,
			bloomLevel: '1st',
			batonPass: ['colorless'],
			effects: [
				{
					type: 'arts_1',
					text: '令嬢のウィンク　30\n自分のサポートが付いているホロメンがいるなら、自分のデッキを1枚引く。'
				}
			],
			officialId: 3206,
			officialName: '雪花ラミィ',
			officialImage: '/wp-content/images/cardlist/hSS01/hBP09-079_SR.png',
			illustrator: '砂利さや(か)'
		}
	]
};
