import type { Chapter } from "../../models/chapter";

// Poglavje 3: A Day in My Life (dnevna rutina, popoln dan, na avtobusni postaji, sedanjik).
// Vsebina je povzeta po temah, besedišču in slovnici učbenika Angleščina 1, ne prepisana.
export const ch3: Chapter = {
	id: "ch3",
	number: 3,
	title: "A Day in My Life",
	titleSl: "Dan v mojem življenju",
	description: "Dnevna rutina, potovanja in sedanji čas.",
	parts: [
		{
			id: "ch3-p1",
			title: "Daily Routine",
			words: [
				{
					id: "ch3-p1-daily-routine",
					en: "daily routine",
					sl: "dnevna rutina",
				},
				{ id: "ch3-p1-get-up", en: "to get up", sl: "vstati" },
				{
					id: "ch3-p1-have-breakfast",
					en: "to have breakfast",
					sl: "zajtrkovati",
				},
				{
					id: "ch3-p1-choir-practice",
					en: "choir practice",
					sl: "pevske vaje",
				},
				{ id: "ch3-p1-scouting", en: "scouting", sl: "skavtstvo" },
				{ id: "ch3-p1-homework", en: "homework", sl: "domača naloga" },
				{ id: "ch3-p1-schedule", en: "schedule", sl: "urnik" },
				{
					id: "ch3-p1-surf-the-internet",
					en: "to surf the Internet",
					sl: "brskati po spletu",
				},
				{
					id: "ch3-p1-music-school",
					en: "music school",
					sl: "glasbena šola",
				},
				{ id: "ch3-p1-go-to-bed", en: "to go to bed", sl: "iti spat" },
			],
			grammar: [
				{
					id: "ch3-p1-g1",
					sentence: "She ___ up at half past six.",
					options: ["gets", "get", "getting"],
					correctAnswer: "gets",
				},
				{
					id: "ch3-p1-g2",
					sentence: "My brother ___ have music school on Fridays.",
					options: ["doesn't", "don't", "isn't"],
					correctAnswer: "doesn't",
				},
				{
					id: "ch3-p1-g3",
					sentence: "I ___ go to choir practice on Mondays.",
					options: ["usually", "usual", "usualy"],
					correctAnswer: "usually",
				},
				{
					id: "ch3-p1-g4",
					sentence: "Lessons finish at half ___ two.",
					options: ["past", "to", "after"],
					correctAnswer: "past",
				},
			],
			sentences: [
				"I get up at half past six.",
				"She doesn't have school on Saturdays.",
				"We usually have dinner at seven.",
				"After school I go to choir practice.",
			],
		},
		{
			id: "ch3-p2",
			title: "A Day in Paradise",
			words: [
				{
					id: "ch3-p2-mountain-cabin",
					en: "mountain cabin",
					sl: "gorska koča",
				},
				{ id: "ch3-p2-cruise-ship", en: "cruise ship", sl: "križarka" },
				{ id: "ch3-p2-farm", en: "farm", sl: "kmetija" },
				{ id: "ch3-p2-mingle", en: "to mingle", sl: "družiti se" },
				{
					id: "ch3-p2-take-pictures",
					en: "to take pictures",
					sl: "fotografirati",
				},
				{
					id: "ch3-p2-camping-equipment",
					en: "camping equipment",
					sl: "oprema za kampiranje",
				},
				{
					id: "ch3-p2-credit-card",
					en: "credit card",
					sl: "kreditna kartica",
				},
				{ id: "ch3-p2-partner", en: "partner", sl: "partner" },
				{
					id: "ch3-p2-ride-a-horse",
					en: "to ride a horse",
					sl: "jahati",
				},
				{
					id: "ch3-p2-in-the-wild",
					en: "in the wild",
					sl: "v divjini",
				},
			],
			grammar: [
				{
					id: "ch3-p2-g1",
					sentence: "On my perfect day I ___ in a mountain cabin.",
					options: ["stay", "stays", "staying"],
					correctAnswer: "stay",
				},
				{
					id: "ch3-p2-g2",
					sentence: "I ___ take my phone with me.",
					options: ["don't", "doesn't", "not"],
					correctAnswer: "don't",
				},
				{
					id: "ch3-p2-g3",
					sentence: "My best friend ___ horses.",
					options: ["loves", "love", "loving"],
					correctAnswer: "loves",
				},
				{
					id: "ch3-p2-g4",
					sentence: "I would like ___ on a cruise ship.",
					options: ["to travel", "travel", "travelling"],
					correctAnswer: "to travel",
				},
			],
			sentences: [
				"On my perfect day I stay on a farm.",
				"I don't need my mobile phone there.",
				"We ride horses in the morning.",
				"I would like to sleep in the wild.",
			],
		},
		{
			id: "ch3-p3",
			title: "At a Bus Station",
			words: [
				{ id: "ch3-p3-timetable", en: "timetable", sl: "vozni red" },
				{ id: "ch3-p3-platform", en: "platform", sl: "peron" },
				{ id: "ch3-p3-passenger", en: "passenger", sl: "potnik" },
				{ id: "ch3-p3-sneeze", en: "to sneeze", sl: "kihniti" },
				{ id: "ch3-p3-cough", en: "to cough", sl: "kašljati" },
				{ id: "ch3-p3-chat", en: "to chat", sl: "klepetati" },
				{ id: "ch3-p3-text", en: "to text", sl: "pošiljati sporočila" },
				{ id: "ch3-p3-laugh", en: "to laugh", sl: "smejati se" },
				{ id: "ch3-p3-wait", en: "to wait", sl: "čakati" },
				{ id: "ch3-p3-delay", en: "delay", sl: "zamuda" },
			],
			grammar: [
				{
					id: "ch3-p3-g1",
					sentence: "Look! The old man ___ reading a newspaper.",
					options: ["is", "are", "does"],
					correctAnswer: "is",
				},
				{
					id: "ch3-p3-g2",
					sentence: "Is she texting her friend? Yes, she ___.",
					options: ["is", "does", "texts"],
					correctAnswer: "is",
				},
				{
					id: "ch3-p3-g3",
					sentence: "Does he work as a driver? No, he ___.",
					options: ["doesn't", "isn't", "don't"],
					correctAnswer: "doesn't",
				},
				{
					id: "ch3-p3-g4",
					sentence: "The children ___ eating apples right now.",
					options: ["are", "is", "do"],
					correctAnswer: "are",
				},
			],
			sentences: [
				"The young man is checking the timetable.",
				"Two students are chatting on the bench.",
				"Is the bus late? Yes, it is.",
				"She works as a nurse in Ljubljana.",
			],
		},
		{
			id: "ch3-p4",
			title: "Present Time",
			words: [
				{ id: "ch3-p4-always", en: "always", sl: "vedno" },
				{ id: "ch3-p4-usually", en: "usually", sl: "navadno" },
				{ id: "ch3-p4-often", en: "often", sl: "pogosto" },
				{ id: "ch3-p4-sometimes", en: "sometimes", sl: "včasih" },
				{ id: "ch3-p4-seldom", en: "seldom", sl: "redko" },
				{
					id: "ch3-p4-hardly-ever",
					en: "hardly ever",
					sl: "skoraj nikoli",
				},
				{ id: "ch3-p4-never", en: "never", sl: "nikoli" },
				{ id: "ch3-p4-constantly", en: "constantly", sl: "nenehno" },
				{ id: "ch3-p4-normally", en: "normally", sl: "običajno" },
				{
					id: "ch3-p4-at-the-moment",
					en: "at the moment",
					sl: "trenutno",
				},
			],
			grammar: [
				{
					id: "ch3-p4-g1",
					sentence: "Right now I ___ my homework.",
					options: ["am doing", "do", "does"],
					correctAnswer: "am doing",
				},
				{
					id: "ch3-p4-g2",
					sentence: "We ___ go to the cinema on Fridays.",
					options: ["often", "are often", "oftens"],
					correctAnswer: "often",
				},
				{
					id: "ch3-p4-g3",
					sentence: "He is ___ tired after training.",
					options: ["always", "ever", "yet"],
					correctAnswer: "always",
				},
				{
					id: "ch3-p4-g4",
					sentence: "My train ___ at 7:15 tomorrow morning.",
					options: ["leaves", "is leave", "leave"],
					correctAnswer: "leaves",
				},
			],
			sentences: [
				"I am never late for school.",
				"She usually walks to school.",
				"At the moment we are writing a test.",
				"My brother is constantly playing games.",
			],
		},
	],
};
