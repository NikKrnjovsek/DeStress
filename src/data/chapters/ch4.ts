import type { Chapter } from "../../models/chapter";

// Poglavje 4: There's Nothing Like Home (družina, odnosi, prazniki, selitev v tujino).
// Vsebina je povzeta po temah, besedišču in slovnici učbenika Angleščina 1, ne prepisana.
export const ch4: Chapter = {
	id: "ch4",
	number: 4,
	title: "There's Nothing Like Home",
	titleSl: "Nikjer ni tako lepo kot doma",
	description: "Družina, prazniki in sorodniki v tujini.",
	parts: [
		{
			id: "ch4-p1",
			title: "Family Matters",
			words: [
				{ id: "ch4-p1-relative", en: "relative", sl: "sorodnik" },
				{ id: "ch4-p1-ancestor", en: "ancestor", sl: "prednik" },
				{ id: "ch4-p1-descendant", en: "descendant", sl: "potomec" },
				{ id: "ch4-p1-stepmother", en: "stepmother", sl: "mačeha" },
				{ id: "ch4-p1-nephew", en: "nephew", sl: "nečak" },
				{ id: "ch4-p1-niece", en: "niece", sl: "nečakinja" },
				{ id: "ch4-p1-engaged", en: "engaged", sl: "zaročen" },
				{ id: "ch4-p1-divorced", en: "divorced", sl: "ločen" },
				{ id: "ch4-p1-widow", en: "widow", sl: "vdova" },
				{ id: "ch4-p1-only-child", en: "only child", sl: "edinec" },
			],
			grammar: [
				{
					id: "ch4-p1-g1",
					sentence: "This is my ___ car.",
					options: ["uncle's", "uncles", "uncles'"],
					correctAnswer: "uncle's",
				},
				{
					id: "ch4-p1-g2",
					sentence: "___ phone is ringing?",
					options: ["Whose", "Who's", "Who"],
					correctAnswer: "Whose",
				},
				{
					id: "ch4-p1-g3",
					sentence: "___ coming to the wedding?",
					options: ["Who's", "Whose", "Who"],
					correctAnswer: "Who's",
				},
				{
					id: "ch4-p1-g4",
					sentence: "The ___ toys are everywhere.",
					options: ["children's", "childrens'", "childrens"],
					correctAnswer: "children's",
				},
			],
			sentences: [
				"My cousin got engaged last summer.",
				"Whose wedding are we going to?",
				"My aunt's house is near the sea.",
				"She is an only child.",
			],
		},
		{
			id: "ch4-p2",
			title: "Family is a Bond Forever",
			words: [
				{ id: "ch4-p2-manners", en: "manners", sl: "lepo vedenje" },
				{ id: "ch4-p2-compliment", en: "compliment", sl: "poklon" },
				{ id: "ch4-p2-punctuality", en: "punctuality", sl: "točnost" },
				{ id: "ch4-p2-atmosphere", en: "atmosphere", sl: "vzdušje" },
				{ id: "ch4-p2-dessert", en: "dessert", sl: "sladica" },
				{ id: "ch4-p2-napkin", en: "napkin", sl: "prtiček" },
				{ id: "ch4-p2-postpone", en: "to postpone", sl: "preložiti" },
				{ id: "ch4-p2-tension", en: "tension", sl: "napetost" },
				{ id: "ch4-p2-custom", en: "custom", sl: "običaj" },
				{ id: "ch4-p2-allowance", en: "allowance", sl: "žepnina" },
			],
			grammar: [
				{
					id: "ch4-p2-g1",
					sentence:
						"My sister loves cooking, ___ I prefer washing up.",
					options: ["whereas", "unlike", "however"],
					correctAnswer: "whereas",
				},
				{
					id: "ch4-p2-g2",
					sentence: "___ my brother, I always come home on time.",
					options: ["Unlike", "Whereas", "But"],
					correctAnswer: "Unlike",
				},
				{
					id: "ch4-p2-g3",
					sentence: "You ___ thank your host after dinner.",
					options: ["should", "mustn't", "don't"],
					correctAnswer: "should",
				},
				{
					id: "ch4-p2-g4",
					sentence: "We eat together ___, usually on Sundays.",
					options: ["regularly", "regular", "regularity"],
					correctAnswer: "regularly",
				},
			],
			sentences: [
				"We always have dinner together on Sundays.",
				"You should not use your phone at the table.",
				"My parents give me a weekly allowance.",
				"There is a warm atmosphere at home.",
			],
		},
		{
			id: "ch4-p3",
			title: "Festive Feelings",
			words: [
				{
					id: "ch4-p3-bank-holiday",
					en: "bank holiday",
					sl: "državni praznik",
				},
				{
					id: "ch4-p3-celebration",
					en: "celebration",
					sl: "praznovanje",
				},
				{
					id: "ch4-p3-independence",
					en: "independence",
					sl: "neodvisnost",
				},
				{ id: "ch4-p3-saint", en: "saint", sl: "svetnik" },
				{ id: "ch4-p3-costume", en: "costume", sl: "kostum" },
				{ id: "ch4-p3-bonfire", en: "bonfire", sl: "kres" },
				{
					id: "ch4-p3-resolution",
					en: "resolution",
					sl: "novoletna zaobljuba",
				},
				{
					id: "ch4-p3-exchange-gifts",
					en: "to exchange gifts",
					sl: "izmenjati darila",
				},
				{ id: "ch4-p3-candle", en: "candle", sl: "sveča" },
				{ id: "ch4-p3-fireworks", en: "fireworks", sl: "ognjemet" },
			],
			grammar: [
				{
					id: "ch4-p3-g1",
					sentence: "It ___ snow on Christmas Day, but I'm not sure.",
					options: ["might", "must", "has to"],
					correctAnswer: "might",
				},
				{
					id: "ch4-p3-g2",
					sentence: "Everyone is wearing a mask. It ___ be Carnival.",
					options: ["must", "can't", "mustn't"],
					correctAnswer: "must",
				},
				{
					id: "ch4-p3-g3",
					sentence: "Statehood Day is ___ 25 June.",
					options: ["on", "in", "at"],
					correctAnswer: "on",
				},
				{
					id: "ch4-p3-g4",
					sentence:
						"We ___ go skiing for New Year, but we haven't decided yet.",
					options: ["may", "must", "will"],
					correctAnswer: "may",
				},
			],
			sentences: [
				"We light candles on the Day of the Dead.",
				"People make bonfires on the eve of May Day.",
				"My resolution is to read more books.",
				"It might snow on New Year's Eve.",
			],
		},
		{
			id: "ch4-p4",
			title: "His Cousin's Family Abroad",
			words: [
				{ id: "ch4-p4-abroad", en: "abroad", sl: "v tujini" },
				{ id: "ch4-p4-move", en: "to move", sl: "preseliti se" },
				{ id: "ch4-p4-settle", en: "to settle", sl: "ustaliti se" },
				{ id: "ch4-p4-homesick", en: "homesick", sl: "domotožen" },
				{ id: "ch4-p4-roots", en: "roots", sl: "korenine" },
				{ id: "ch4-p4-miss", en: "to miss", sl: "pogrešati" },
				{
					id: "ch4-p4-neighbourhood",
					en: "neighbourhood",
					sl: "soseska",
				},
				{ id: "ch4-p4-immigrant", en: "immigrant", sl: "priseljenec" },
				{ id: "ch4-p4-worried", en: "worried", sl: "zaskrbljen" },
				{ id: "ch4-p4-excited", en: "excited", sl: "navdušen" },
			],
			grammar: [
				{
					id: "ch4-p4-g1",
					sentence: "She wasn't feeling ___ better after the move.",
					options: ["any", "some", "no"],
					correctAnswer: "any",
				},
				{
					id: "ch4-p4-g2",
					sentence: "He ___ found a job in Ohio.",
					options: ["finally", "final", "finality"],
					correctAnswer: "finally",
				},
				{
					id: "ch4-p4-g3",
					sentence: "They speak English ___ now.",
					options: ["fluently", "fluent", "fluency"],
					correctAnswer: "fluently",
				},
				{
					id: "ch4-p4-g4",
					sentence: "It ___ that they are happy in America.",
					options: ["seems", "seem", "seeming"],
					correctAnswer: "seems",
				},
			],
			sentences: [
				"My cousin's family moved to America.",
				"She still misses her friends in Slovenia.",
				"It seems that they are happy there.",
				"He finally settled into his new home.",
			],
		},
	],
};
