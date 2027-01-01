SELECT 
printings.name_en, printings.art_url, printings.rarity_id, 
printings.id AS printing_id, sets.label AS set_label,
sets.color AS set_color,
cards.card_number, JSON_GROUP_ARRAY(cards.color) AS color_id_json,
CASE WHEN owned.id IS NOT NULL THEN 1 ELSE 0 END AS is_owned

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
LEFT JOIN rarities ON rarities.id = printings.rarity_id
LEFT JOIN card_talents ON card_talents.card_id = printings.card_id
LEFT JOIN talents ON talents.id = card_talents.talent_id
LEFT JOIN owned ON owned.printing_id = printings.id

GROUP BY printings.name_en, printings.art_url, printings.rarity_id, cards.card_number
LIMIT 100;

--- drop all tables
DROP TABLE types;
DROP TABLE sub_types;
DROP TABLE colors;
DROP TABLE talents;
DROP TABLE rarities;
DROP TABLE sets;
DROP TABLE effect_types;
DROP TABLE effects;
DROP TABLE cards;
DROP TABLE printings;
DROP TABLE card_effects;
DROP TABLE card_talents;
DROP TABLE card_colors;
DROP TABLE printing_sets;

