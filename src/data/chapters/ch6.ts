import type { Chapter } from "../../models/chapter";

// Poglavje 6: On the Sunny Side of the Alps (Slovenija, obiski, kulinarika, prihodnost).
// Vsebina je povzeta po temah, besedišču in slovnici učbenika Angleščina 1, ne prepisana.
export const ch6: Chapter = {
	id: "ch6",
	number: 6,
	title: "On the Sunny Side of the Alps",
	titleSl: "Na sončni strani Alp",
	description: "Slovenija, obiski, kulinarika in prihodnost.",
	parts: [
		{
			id: "ch6-p1",
			title: "Experience Slovenia",
			words: [
				{
					id: "ch6-p1-mountain-range",
					en: "mountain range",
					sl: "gorovje",
				},
				{ id: "ch6-p1-coast", en: "coast", sl: "obala" },
				{ id: "ch6-p1-port", en: "port", sl: "pristanišče" },
				{ id: "ch6-p1-plain", en: "plain", sl: "ravnina" },
				{ id: "ch6-p1-cave", en: "cave", sl: "jama" },
				{ id: "ch6-p1-lake", en: "lake", sl: "jezero" },
				{ id: "ch6-p1-capital", en: "capital", sl: "glavno mesto" },
				{ id: "ch6-p1-getaway", en: "getaway", sl: "kratek oddih" },
				{ id: "ch6-p1-landscape", en: "landscape", sl: "pokrajina" },
				{ id: "ch6-p1-vineyard", en: "vineyard", sl: "vinograd" },
			],
			grammar: [
				{
					id: "ch6-p1-g1",
					sentence: "There ___ many caves in the Karst region.",
					options: ["are", "is", "be"],
					correctAnswer: "are",
				},
				{
					id: "ch6-p1-g2",
					sentence: "There ___ a castle above Lake Bled.",
					options: ["is", "are", "be"],
					correctAnswer: "is",
				},
				{
					id: "ch6-p1-g3",
					sentence: "Slovenians are said ___ hard-working.",
					options: ["to be", "being", "be"],
					correctAnswer: "to be",
				},
				{
					id: "ch6-p1-g4",
					sentence: "Triglav is the ___ mountain in Slovenia.",
					options: ["highest", "higher", "high"],
					correctAnswer: "highest",
				},
			],
			sentences: [
				"There are many caves in Slovenia.",
				"Ljubljana is the capital of Slovenia.",
				"Slovenians are said to be hard-working.",
				"We spent a short getaway at the coast.",
			],
		},
		{
			id: "ch6-p2",
			title: "Come Visit Me Soon",
			words: [
				{ id: "ch6-p2-invite", en: "to invite", sl: "povabiti" },
				{ id: "ch6-p2-invitation", en: "invitation", sl: "vabilo" },
				{ id: "ch6-p2-guest", en: "guest", sl: "gost" },
				{ id: "ch6-p2-host", en: "host", sl: "gostitelj" },
				{
					id: "ch6-p2-hang-up",
					en: "to hang up",
					sl: "odložiti telefon",
				},
				{
					id: "ch6-p2-drop-by",
					en: "to drop by",
					sl: "skočiti na obisk",
				},
				{ id: "ch6-p2-vicinity", en: "vicinity", sl: "bližina" },
				{ id: "ch6-p2-stay", en: "to stay", sl: "bivati" },
				{
					id: "ch6-p2-welcome",
					en: "to welcome",
					sl: "prisrčno sprejeti",
				},
				{ id: "ch6-p2-visit", en: "visit", sl: "obisk" },
			],
			grammar: [
				{
					id: "ch6-p2-g1",
					sentence: "Can you tell me where the station ___?",
					options: ["is", "does", "are"],
					correctAnswer: "is",
				},
				{
					id: "ch6-p2-g2",
					sentence: "I wonder ___ you can visit us in July.",
					options: ["if", "that", "what"],
					correctAnswer: "if",
				},
				{
					id: "ch6-p2-g3",
					sentence: "Do you know what time the bus ___?",
					options: ["leaves", "does leave", "leave"],
					correctAnswer: "leaves",
				},
				{
					id: "ch6-p2-g4",
					sentence: "Could you tell me how long you ___ stay?",
					options: ["will", "do", "are"],
					correctAnswer: "will",
				},
			],
			sentences: [
				"Could you tell me where you live?",
				"Drop by whenever you are in the vicinity.",
				"I wonder if you can come in summer.",
				"We would love to invite you to Ljubljana.",
			],
		},
		{
			id: "ch6-p3",
			title: "Slovenian Cuisine",
			words: [
				{ id: "ch6-p3-dish", en: "dish", sl: "jed" },
				{ id: "ch6-p3-starter", en: "starter", sl: "predjed" },
				{
					id: "ch6-p3-main-course",
					en: "main course",
					sl: "glavna jed",
				},
				{ id: "ch6-p3-side-dish", en: "side dish", sl: "priloga" },
				{ id: "ch6-p3-stew", en: "stew", sl: "enolončnica" },
				{
					id: "ch6-p3-dry-cured-ham",
					en: "dry-cured ham",
					sl: "pršut",
				},
				{
					id: "ch6-p3-sauerkraut",
					en: "sauerkraut",
					sl: "kislo zelje",
				},
				{ id: "ch6-p3-sour", en: "sour", sl: "kisel" },
				{ id: "ch6-p3-waiter", en: "waiter", sl: "natakar" },
				{ id: "ch6-p3-order", en: "to order", sl: "naročiti" },
			],
			grammar: [
				{
					id: "ch6-p3-g1",
					sentence: "This dessert is ___ sweet for me.",
					options: ["too", "enough", "much"],
					correctAnswer: "too",
				},
				{
					id: "ch6-p3-g2",
					sentence: "In winter, jota is ___ than ice cream.",
					options: ["warmer", "warmest", "more warm"],
					correctAnswer: "warmer",
				},
				{
					id: "ch6-p3-g3",
					sentence: "___ you like to order a starter?",
					options: ["Would", "Will", "Do"],
					correctAnswer: "Would",
				},
				{
					id: "ch6-p3-g4",
					sentence: "I ___ have the mushroom soup, please.",
					options: ["will", "am", "do"],
					correctAnswer: "will",
				},
			],
			sentences: [
				"Potica is a traditional Slovenian dessert.",
				"I would like to order jota, please.",
				"This soup is too salty.",
				"Carniolan sausage is served with sauerkraut.",
			],
		},
		{
			id: "ch6-p4",
			title: "Future Comes Soon Enough",
			words: [
				{ id: "ch6-p4-future", en: "future", sl: "prihodnost" },
				{ id: "ch6-p4-plan", en: "plan", sl: "načrt" },
				{ id: "ch6-p4-predict", en: "to predict", sl: "napovedati" },
				{
					id: "ch6-p4-forecast",
					en: "forecast",
					sl: "vremenska napoved",
				},
				{ id: "ch6-p4-decision", en: "decision", sl: "odločitev" },
				{ id: "ch6-p4-career", en: "career", sl: "kariera" },
				{
					id: "ch6-p4-graduate",
					en: "to graduate",
					sl: "končati šolanje",
				},
				{ id: "ch6-p4-ambition", en: "ambition", sl: "ambicija" },
				{ id: "ch6-p4-spontaneous", en: "spontaneous", sl: "spontan" },
				{ id: "ch6-p4-probably", en: "probably", sl: "verjetno" },
			],
			grammar: [
				{
					id: "ch6-p4-g1",
					sentence: "Look at those dark clouds! It ___ rain.",
					options: ["is going to", "will", "rains"],
					correctAnswer: "is going to",
				},
				{
					id: "ch6-p4-g2",
					sentence: "The phone is ringing. I ___ answer it.",
					options: ["will", "am going to", "answer"],
					correctAnswer: "will",
				},
				{
					id: "ch6-p4-g3",
					sentence: "We ___ meeting our friends tomorrow at six.",
					options: ["are", "will", "going"],
					correctAnswer: "are",
				},
				{
					id: "ch6-p4-g4",
					sentence: "I think robots ___ do most jobs in the future.",
					options: ["will", "are", "going"],
					correctAnswer: "will",
				},
			],
			sentences: [
				"I am going to study medicine.",
				"It will probably rain tomorrow.",
				"We are meeting at the station at six.",
				"I think I will become a teacher.",
			],
		},
	],
};
