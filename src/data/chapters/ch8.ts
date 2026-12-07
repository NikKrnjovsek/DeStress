import type { Chapter } from "../../models/chapter";

// Poglavje 8: Good Health Is Above Wealth (zdravje, navade, nakupovanje).
// Vsebina je povzeta po temah učbenika Angleščina 1, ne prepisana.
export const ch8: Chapter = {
	id: "ch8",
	number: 8,
	title: "Good Health Is Above Wealth",
	titleSl: "Zdravje je največje bogastvo",
	description: "Zdrave navade, dobro počutje in pametno nakupovanje.",
	parts: [
		{
			id: "ch8-p1",
			title: "A Wise Old Man Once Said",
			words: [
				{ id: "ch8-p1-health", en: "health", sl: "zdravje" },
				{ id: "ch8-p1-advice", en: "advice", sl: "nasvet" },
				{ id: "ch8-p1-wise", en: "wise", sl: "moder" },
				{ id: "ch8-p1-habit", en: "habit", sl: "navada" },
				{ id: "ch8-p1-rest", en: "rest", sl: "počitek" },
				{ id: "ch8-p1-relax", en: "to relax", sl: "sprostiti se" },
				{ id: "ch8-p1-mind", en: "mind", sl: "um" },
				{ id: "ch8-p1-body", en: "body", sl: "telo" },
				{ id: "ch8-p1-balance", en: "balance", sl: "ravnovesje" },
				{ id: "ch8-p1-wealth", en: "wealth", sl: "bogastvo" },
			],
			grammar: [
				{
					id: "ch8-p1-g1",
					sentence: "You ___ sleep eight hours a night.",
					options: ["should", "shouldn't", "aren't"],
					correctAnswer: "should",
				},
				{
					id: "ch8-p1-g2",
					sentence: "He ___ eat so much sugar.",
					options: ["shouldn't", "should", "can"],
					correctAnswer: "shouldn't",
				},
				{
					id: "ch8-p1-g3",
					sentence: "We ___ take care of our health.",
					options: ["should", "shouldn't", "won't"],
					correctAnswer: "should",
				},
				{
					id: "ch8-p1-g4",
					sentence: "You ___ worry too much.",
					options: ["shouldn't", "should", "must"],
					correctAnswer: "shouldn't",
				},
			],
			sentences: [
				"Health is more important than money.",
				"You should listen to good advice.",
				"A healthy mind needs a healthy body.",
				"We should not ignore our bodies.",
			],
		},
		{
			id: "ch8-p2",
			title: "Think Pink",
			words: [
				{ id: "ch8-p2-positive", en: "positive", sl: "pozitiven" },
				{
					id: "ch8-p2-optimistic",
					en: "optimistic",
					sl: "optimističen",
				},
				{ id: "ch8-p2-mood", en: "mood", sl: "razpoloženje" },
				{ id: "ch8-p2-feeling", en: "feeling", sl: "občutek" },
				{ id: "ch8-p2-smile", en: "to smile", sl: "nasmehniti se" },
				{ id: "ch8-p2-confident", en: "confident", sl: "samozavesten" },
				{ id: "ch8-p2-grateful", en: "grateful", sl: "hvaležen" },
				{ id: "ch8-p2-worry", en: "to worry", sl: "skrbeti" },
				{ id: "ch8-p2-calm", en: "calm", sl: "miren" },
				{ id: "ch8-p2-cheerful", en: "cheerful", sl: "dobre volje" },
			],
			grammar: [
				{
					id: "ch8-p2-g1",
					sentence: "She ___ feels happy in the morning.",
					options: ["always", "am", "being"],
					correctAnswer: "always",
				},
				{
					id: "ch8-p2-g2",
					sentence: "I ___ worry about small things.",
					options: ["never", "not", "no"],
					correctAnswer: "never",
				},
				{
					id: "ch8-p2-g3",
					sentence: "He ___ a very positive person.",
					options: ["is", "are", "be"],
					correctAnswer: "is",
				},
				{
					id: "ch8-p2-g4",
					sentence: "They ___ smile at everyone.",
					options: ["often", "much", "very"],
					correctAnswer: "often",
				},
			],
			sentences: [
				"Try to think positive thoughts.",
				"A good mood makes the day better.",
				"She is always calm and confident.",
				"We should be grateful for small things.",
			],
		},
		{
			id: "ch8-p3",
			title: "Old Habits Die Hard",
			words: [
				{ id: "ch8-p3-routine", en: "routine", sl: "rutina" },
				{ id: "ch8-p3-quit", en: "to quit", sl: "opustiti" },
				{ id: "ch8-p3-change", en: "to change", sl: "spremeniti" },
				{ id: "ch8-p3-unhealthy", en: "unhealthy", sl: "nezdrav" },
				{ id: "ch8-p3-exercise", en: "exercise", sl: "vadba" },
				{
					id: "ch8-p3-junk-food",
					en: "junk food",
					sl: "nezdrava hrana",
				},
				{ id: "ch8-p3-avoid", en: "to avoid", sl: "izogibati se" },
				{ id: "ch8-p3-willpower", en: "willpower", sl: "moč volje" },
				{ id: "ch8-p3-improve", en: "to improve", sl: "izboljšati" },
				{
					id: "ch8-p3-lifestyle",
					en: "lifestyle",
					sl: "življenjski slog",
				},
			],
			grammar: [
				{
					id: "ch8-p3-g1",
					sentence: "I ___ to eat a lot of junk food.",
					options: ["used", "use", "am used"],
					correctAnswer: "used",
				},
				{
					id: "ch8-p3-g2",
					sentence: "She ___ given up smoking.",
					options: ["has", "have", "is"],
					correctAnswer: "has",
				},
				{
					id: "ch8-p3-g3",
					sentence: "We ___ started to exercise more.",
					options: ["have", "has", "are"],
					correctAnswer: "have",
				},
				{
					id: "ch8-p3-g4",
					sentence: "He ___ not changed his routine yet.",
					options: ["has", "have", "did"],
					correctAnswer: "has",
				},
			],
			sentences: [
				"Old habits are hard to break.",
				"I used to drink too much coffee.",
				"She has improved her lifestyle a lot.",
				"Try to avoid unhealthy food.",
			],
		},
		{
			id: "ch8-p4",
			title: "With or Without a Shopping List?",
			words: [
				{
					id: "ch8-p4-shopping-list",
					en: "shopping list",
					sl: "nakupovalni seznam",
				},
				{ id: "ch8-p4-groceries", en: "groceries", sl: "živila" },
				{
					id: "ch8-p4-supermarket",
					en: "supermarket",
					sl: "trgovina z živili",
				},
				{
					id: "ch8-p4-vegetables",
					en: "vegetables",
					sl: "zelenjava",
				},
				{ id: "ch8-p4-fruit", en: "fruit", sl: "sadje" },
				{ id: "ch8-p4-spend", en: "to spend", sl: "porabiti (denar)" },
				{ id: "ch8-p4-save", en: "to save", sl: "prihraniti" },
				{ id: "ch8-p4-receipt", en: "receipt", sl: "račun" },
				{ id: "ch8-p4-fresh", en: "fresh", sl: "svež" },
				{ id: "ch8-p4-healthy", en: "healthy", sl: "zdrav" },
			],
			grammar: [
				{
					id: "ch8-p4-g1",
					sentence: "We don't have ___ milk left.",
					options: ["much", "many", "a"],
					correctAnswer: "much",
				},
				{
					id: "ch8-p4-g2",
					sentence: "How ___ apples do you want?",
					options: ["many", "much", "a lot"],
					correctAnswer: "many",
				},
				{
					id: "ch8-p4-g3",
					sentence: "I bought ___ fresh vegetables.",
					options: ["some", "any", "much"],
					correctAnswer: "some",
				},
				{
					id: "ch8-p4-g4",
					sentence: "She spends ___ of money on food.",
					options: ["a lot", "much", "many"],
					correctAnswer: "a lot",
				},
			],
			sentences: [
				"I always make a shopping list.",
				"There isn't much fruit in the fridge.",
				"We bought a lot of fresh vegetables.",
				"How many eggs do we need?",
			],
		},
	],
};

export default ch8;
