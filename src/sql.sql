
SELECT 
printings.name_en, printings.art_url, printings.rarity_id, 
sets.label AS set_label,
cards.card_number, JSON_GROUP_ARRAY(cards.color) AS color_id_json 
FROM printings 
LEFT JOIN (
	SELECT 
		cards.id AS card_id, colors.hex AS color, 
		cards.card_number as card_number 
	FROM cards 
	INNER JOIN card_colors ON card_colors.card_id = cards.id 
	LEFT JOIN colors ON colors.id = card_colors.color_id
) AS cards
ON cards.card_id = printings.card_id
LEFT JOIN printing_sets ON printing_sets.printing_id = printings.id
LEFT JOIN sets ON sets.id = printing_sets.set_id
GROUP BY printings.name_en, printings.art_url, printings.rarity_id, cards.card_number