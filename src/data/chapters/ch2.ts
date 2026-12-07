import type { Chapter } from "../../models/chapter";

// Poglavje 2: Knowing Me, Knowing You (osebnost, stil, izgovorjava, primerjave).
// Vsebina je povzeta po temah, besedišču in slovnici učbenika Angleščina 1, ne prepisana.
export const ch2: Chapter = {
	id: "ch2",
	number: 2,
	title: "Knowing Me, Knowing You",
	titleSl: "Spoznaj mene, spoznaj sebe",
	description: "Osebnost, stil in prvi vtisi.",
	parts: [
		{
			id: "ch2-p1",
			title: "Teenagers' Personalities",
			words: [
				{ id: "ch2-p1-rebellious", en: "rebellious", sl: "uporen" },
				{
					id: "ch2-p1-responsible",
					en: "responsible",
					sl: "odgovoren",
				},
				{ id: "ch2-p1-shy", en: "shy", sl: "sramežljiv" },
				{ id: "ch2-p1-polite", en: "polite", sl: "vljuden" },
				{ id: "ch2-p1-rude", en: "rude", sl: "nesramen" },
				{ id: "ch2-p1-lazy", en: "lazy", sl: "len" },
				{ id: "ch2-p1-tidy", en: "tidy", sl: "urejen" },
				{ id: "ch2-p1-untidy", en: "untidy", sl: "neurejen" },
				{
					id: "ch2-p1-optimistic",
					en: "optimistic",
					sl: "optimističen",
				},
				{ id: "ch2-p1-ignorant", en: "ignorant", sl: "neveden" },
			],
			grammar: [
				{
					id: "ch2-p1-g1",
					sentence: "I don't think teenagers ___ lazy.",
					options: ["are", "is", "be"],
					correctAnswer: "are",
				},
				{
					id: "ch2-p1-g2",
					sentence: "He never says thank you. He is ___.",
					options: ["impolite", "unpolite", "dispolite"],
					correctAnswer: "impolite",
				},
				{
					id: "ch2-p1-g3",
					sentence: "She is ___ responsible than her sister.",
					options: ["more", "most", "much"],
					correctAnswer: "more",
				},
				{
					id: "ch2-p1-g4",
					sentence: "I'm convinced ___ most teenagers are honest.",
					options: ["that", "what", "if"],
					correctAnswer: "that",
				},
			],
			sentences: [
				"Teenagers are not always rebellious.",
				"I think my best friend is very responsible.",
				"He is shy but very polite.",
				"In my opinion, lazy people miss a lot.",
			],
		},
		{
			id: "ch2-p2",
			title: "Teenager Styles",
			words: [
				{ id: "ch2-p2-casual", en: "casual", sl: "sproščen" },
				{ id: "ch2-p2-formal", en: "formal", sl: "svečan" },
				{
					id: "ch2-p2-sophisticated",
					en: "sophisticated",
					sl: "prefinjen",
				},
				{ id: "ch2-p2-urban", en: "urban", sl: "urban" },
				{ id: "ch2-p2-trendy", en: "trendy", sl: "moderen" },
				{ id: "ch2-p2-comfortable", en: "comfortable", sl: "udoben" },
				{
					id: "ch2-p2-fashionable",
					en: "fashionable",
					sl: "modno oblečen",
				},
				{ id: "ch2-p2-sporty", en: "sporty", sl: "športen" },
				{ id: "ch2-p2-hoodie", en: "hoodie", sl: "pulover s kapuco" },
				{ id: "ch2-p2-sneakers", en: "sneakers", sl: "superge" },
			],
			grammar: [
				{
					id: "ch2-p2-g1",
					sentence: "Today she ___ a black hoodie.",
					options: ["is wearing", "wears", "wear"],
					correctAnswer: "is wearing",
				},
				{
					id: "ch2-p2-g2",
					sentence: "He usually ___ jeans and sneakers.",
					options: ["wears", "is wearing", "wear"],
					correctAnswer: "wears",
				},
				{
					id: "ch2-p2-g3",
					sentence: "I like this jacket ___ it is comfortable.",
					options: ["because", "so", "but"],
					correctAnswer: "because",
				},
				{
					id: "ch2-p2-g4",
					sentence: "They ___ wearing formal clothes at the moment.",
					options: ["are", "is", "do"],
					correctAnswer: "are",
				},
			],
			sentences: [
				"She usually wears casual clothes.",
				"Today he is wearing a formal suit.",
				"I like sneakers because they are comfortable.",
				"Her style is trendy and urban.",
			],
		},
		{
			id: "ch2-p3",
			title: "What Does it Sound Like?",
			words: [
				{ id: "ch2-p3-phonetic", en: "phonetic", sl: "fonetičen" },
				{
					id: "ch2-p3-transcription",
					en: "transcription",
					sl: "zapis",
				},
				{
					id: "ch2-p3-silent-letter",
					en: "silent letter",
					sl: "nema črka",
				},
				{ id: "ch2-p3-stress", en: "stress", sl: "naglas" },
				{ id: "ch2-p3-syllable", en: "syllable", sl: "zlog" },
				{ id: "ch2-p3-vowel", en: "vowel", sl: "samoglasnik" },
				{ id: "ch2-p3-consonant", en: "consonant", sl: "soglasnik" },
				{ id: "ch2-p3-lose", en: "to lose", sl: "izgubiti" },
				{ id: "ch2-p3-loose", en: "loose", sl: "ohlapen" },
				{ id: "ch2-p3-although", en: "although", sl: "čeprav" },
			],
			grammar: [
				{
					id: "ch2-p3-g1",
					sentence:
						"___ e-dictionaries are fast, I still like books.",
					options: ["Although", "Despite", "However"],
					correctAnswer: "Although",
				},
				{
					id: "ch2-p3-g2",
					sentence:
						"On the one hand it is cheap, but on the ___ hand it is slow.",
					options: ["other", "another", "second"],
					correctAnswer: "other",
				},
				{
					id: "ch2-p3-g3",
					sentence: "Don't ___ your keys again!",
					options: ["lose", "loose", "lost"],
					correctAnswer: "lose",
				},
				{
					id: "ch2-p3-g4",
					sentence: "These trousers are too ___.",
					options: ["loose", "lose", "lost"],
					correctAnswer: "loose",
				},
			],
			sentences: [
				"The letter k in knife is silent.",
				"Although the word looks easy, it is hard to say.",
				"Check the stress in your dictionary.",
				"On the other hand, books never need batteries.",
			],
		},
		{
			id: "ch2-p4",
			title: "The Sooner, the Better",
			words: [
				{
					id: "ch2-p4-testimonial",
					en: "testimonial",
					sl: "priporočilo",
				},
				{ id: "ch2-p4-awesome", en: "awesome", sl: "izjemen" },
				{
					id: "ch2-p4-motivating",
					en: "motivating",
					sl: "motivirajoč",
				},
				{ id: "ch2-p4-supportive", en: "supportive", sl: "spodbuden" },
				{ id: "ch2-p4-caring", en: "caring", sl: "skrben" },
				{ id: "ch2-p4-residence", en: "residence", sl: "bivališče" },
				{ id: "ch2-p4-talkative", en: "talkative", sl: "zgovoren" },
				{ id: "ch2-p4-tour", en: "tour", sl: "ogled" },
				{ id: "ch2-p4-guidance", en: "guidance", sl: "svetovanje" },
				{
					id: "ch2-p4-accommodation",
					en: "accommodation",
					sl: "nastanitev",
				},
			],
			grammar: [
				{
					id: "ch2-p4-g1",
					sentence: "This school is ___ than my old one.",
					options: ["better", "gooder", "best"],
					correctAnswer: "better",
				},
				{
					id: "ch2-p4-g2",
					sentence: "The course was not as expensive ___ we thought.",
					options: ["as", "than", "like"],
					correctAnswer: "as",
				},
				{
					id: "ch2-p4-g3",
					sentence:
						"Our teacher is the ___ supportive person I know.",
					options: ["most", "more", "much"],
					correctAnswer: "most",
				},
				{
					id: "ch2-p4-g4",
					sentence: "The new residence is much ___ than the old one.",
					options: ["bigger", "biggest", "more big"],
					correctAnswer: "bigger",
				},
			],
			sentences: [
				"The sooner you start, the better.",
				"Our teachers are very supportive.",
				"The accommodation was better than we expected.",
				"It was the most motivating course ever.",
			],
		},
	],
};
