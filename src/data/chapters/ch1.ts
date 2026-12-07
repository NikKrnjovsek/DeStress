import type { Chapter } from "../../models/chapter";

// Poglavje 1: All Different, All Equal (Evropa, narodnosti, stereotipi, jeziki, slovar).
// Vsebina je povzeta po temah, besedišču in slovnici učbenika Angleščina 1, ne prepisana.
export const ch1: Chapter = {
	id: "ch1",
	number: 1,
	title: "All Different, All Equal",
	titleSl: "Vsi različni, vsi enaki",
	description: "Evropa, narodnosti, stereotipi in jeziki.",
	parts: [
		{
			id: "ch1-p1",
			title: "A Colourful and Multi-Ethnic Europe",
			words: [
				{ id: "ch1-p1-diverse", en: "diverse", sl: "raznolik" },
				{ id: "ch1-p1-various", en: "various", sl: "razni" },
				{ id: "ch1-p1-strength", en: "strength", sl: "prednost" },
				{ id: "ch1-p1-drawback", en: "drawback", sl: "pomanjkljivost" },
				{ id: "ch1-p1-landmark", en: "landmark", sl: "znamenitost" },
				{ id: "ch1-p1-indigenous", en: "indigenous", sl: "avtohton" },
				{ id: "ch1-p1-heritage", en: "heritage", sl: "dediščina" },
				{ id: "ch1-p1-vanish", en: "to vanish", sl: "izginiti" },
				{ id: "ch1-p1-mosaic", en: "mosaic", sl: "mozaik" },
				{ id: "ch1-p1-border", en: "border", sl: "meja" },
			],
			grammar: [
				{
					id: "ch1-p1-g1",
					sentence: "Slovenia ___ four neighbouring countries.",
					options: ["has", "have", "is"],
					correctAnswer: "has",
				},
				{
					id: "ch1-p1-g2",
					sentence: "The official language of Austria ___ German.",
					options: ["is", "are", "be"],
					correctAnswer: "is",
				},
				{
					id: "ch1-p1-g3",
					sentence: "___ Netherlands is famous for its windmills.",
					options: ["The", "A", "An"],
					correctAnswer: "The",
				},
				{
					id: "ch1-p1-g4",
					sentence: "Europe is ___ diverse than many people think.",
					options: ["more", "most", "much"],
					correctAnswer: "more",
				},
			],
			sentences: [
				"Europe is a mosaic of cultures.",
				"Slovenia borders Italy, Austria, Hungary and Croatia.",
				"Our cultural heritage must not vanish.",
				"Many languages are spoken in Europe.",
			],
		},
		{
			id: "ch1-p2",
			title: "Nationality Stereotypes",
			words: [
				{ id: "ch1-p2-stereotype", en: "stereotype", sl: "stereotip" },
				{ id: "ch1-p2-prejudice", en: "prejudice", sl: "predsodek" },
				{
					id: "ch1-p2-discrimination",
					en: "discrimination",
					sl: "diskriminacija",
				},
				{
					id: "ch1-p2-nationality",
					en: "nationality",
					sl: "narodnost",
				},
				{ id: "ch1-p2-swiss", en: "Swiss", sl: "švicarski" },
				{ id: "ch1-p2-dutch", en: "Dutch", sl: "nizozemski" },
				{ id: "ch1-p2-belgian", en: "Belgian", sl: "belgijski" },
				{ id: "ch1-p2-finnish", en: "Finnish", sl: "finski" },
				{ id: "ch1-p2-reserved", en: "reserved", sl: "zadržan" },
				{ id: "ch1-p2-punctual", en: "punctual", sl: "točen" },
			],
			grammar: [
				{
					id: "ch1-p2-g1",
					sentence: "People say the British always ___ an umbrella.",
					options: ["carry", "carries", "carrying"],
					correctAnswer: "carry",
				},
				{
					id: "ch1-p2-g2",
					sentence: "As far as I'm ___, stereotypes are unfair.",
					options: ["concerned", "concerning", "concern"],
					correctAnswer: "concerned",
				},
				{
					id: "ch1-p2-g3",
					sentence:
						"My Dutch friend ___ to school by bike every day.",
					options: ["cycles", "cycle", "cycling"],
					correctAnswer: "cycles",
				},
				{
					id: "ch1-p2-g4",
					sentence: "If you ask ___, not all Italians love pasta.",
					options: ["me", "my", "I"],
					correctAnswer: "me",
				},
			],
			sentences: [
				"Stereotypes are often based on prejudice.",
				"In my view, every nation is different.",
				"Frankly speaking, I don't believe in stereotypes.",
				"The Swiss are said to be very punctual.",
			],
		},
		{
			id: "ch1-p3",
			title: "A Multilingual Europe",
			words: [
				{
					id: "ch1-p3-mother-tongue",
					en: "mother tongue",
					sl: "materni jezik",
				},
				{
					id: "ch1-p3-foreign-language",
					en: "foreign language",
					sl: "tuji jezik",
				},
				{ id: "ch1-p3-bilingual", en: "bilingual", sl: "dvojezičen" },
				{ id: "ch1-p3-fluent", en: "fluent", sl: "tekoč" },
				{ id: "ch1-p3-accent", en: "accent", sl: "naglas" },
				{ id: "ch1-p3-translate", en: "to translate", sl: "prevesti" },
				{ id: "ch1-p3-interpreter", en: "interpreter", sl: "tolmač" },
				{
					id: "ch1-p3-official-language",
					en: "official language",
					sl: "uradni jezik",
				},
				{ id: "ch1-p3-dialect", en: "dialect", sl: "narečje" },
				{ id: "ch1-p3-proverb", en: "proverb", sl: "pregovor" },
			],
			grammar: [
				{
					id: "ch1-p3-g1",
					sentence:
						"In my ___, everyone should learn two foreign languages.",
					options: ["opinion", "think", "mind"],
					correctAnswer: "opinion",
				},
				{
					id: "ch1-p3-g2",
					sentence: "To my ___, English is easier than German.",
					options: ["mind", "opinion", "believe"],
					correctAnswer: "mind",
				},
				{
					id: "ch1-p3-g3",
					sentence: "My grandmother ___ speak three languages.",
					options: ["can", "cans", "is"],
					correctAnswer: "can",
				},
				{
					id: "ch1-p3-g4",
					sentence:
						"I believe ___ learning languages opens many doors.",
					options: ["that", "what", "which"],
					correctAnswer: "that",
				},
			],
			sentences: [
				"Slovenian is my mother tongue.",
				"She speaks English fluently.",
				"In my opinion, languages connect people.",
				"An interpreter translates spoken words.",
			],
		},
		{
			id: "ch1-p4",
			title: "The Dictionary",
			words: [
				{ id: "ch1-p4-entry", en: "entry", sl: "geslo" },
				{ id: "ch1-p4-headword", en: "headword", sl: "iztočnica" },
				{ id: "ch1-p4-define", en: "to define", sl: "opredeliti" },
				{
					id: "ch1-p4-monolingual",
					en: "monolingual",
					sl: "enojezičen",
				},
				{
					id: "ch1-p4-reference-book",
					en: "reference book",
					sl: "priročnik",
				},
				{
					id: "ch1-p4-pronunciation",
					en: "pronunciation",
					sl: "izgovorjava",
				},
				{
					id: "ch1-p4-collocation",
					en: "collocation",
					sl: "besedna zveza",
				},
				{ id: "ch1-p4-synonym", en: "synonym", sl: "sopomenka" },
				{ id: "ch1-p4-antonym", en: "antonym", sl: "protipomenka" },
				{
					id: "ch1-p4-word-family",
					en: "word family",
					sl: "besedna družina",
				},
			],
			grammar: [
				{
					id: "ch1-p4-g1",
					sentence: "This is the ___ day of my life.",
					options: ["happiest", "most happy", "happyest"],
					correctAnswer: "happiest",
				},
				{
					id: "ch1-p4-g2",
					sentence: "There are two ___ on my desk.",
					options: ["dictionaries", "dictionarys", "dictionary"],
					correctAnswer: "dictionaries",
				},
				{
					id: "ch1-p4-g3",
					sentence: "Yesterday I ___ a new word in the dictionary.",
					options: ["found", "finded", "find"],
					correctAnswer: "found",
				},
				{
					id: "ch1-p4-g4",
					sentence: "'Big' and 'large' are ___.",
					options: ["synonyms", "antonyms", "collocations"],
					correctAnswer: "synonyms",
				},
			],
			sentences: [
				"Look up the word in a dictionary.",
				"'Hot' and 'cold' are antonyms.",
				"Each entry shows the pronunciation.",
				"A monolingual dictionary explains words in English.",
			],
		},
	],
};
