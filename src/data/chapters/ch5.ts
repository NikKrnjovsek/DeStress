import type { Chapter } from "../../models/chapter";

// Poglavje 5: Lonely? So What, Read a Book (knjižnica, digitalno branje, književnost, pravljice).
// Vsebina je povzeta po temah, besedišču in slovnici učbenika Angleščina 1, ne prepisana.
export const ch5: Chapter = {
	id: "ch5",
	number: 5,
	title: "Lonely? So What, Read a Book",
	titleSl: "Osamljen? Pa kaj, beri knjigo",
	description: "Knjižnica, digitalni svet in književnost.",
	parts: [
		{
			id: "ch5-p1",
			title: "The Library",
			words: [
				{ id: "ch5-p1-librarian", en: "librarian", sl: "knjižničar" },
				{
					id: "ch5-p1-library-card",
					en: "library card",
					sl: "članska izkaznica knjižnice",
				},
				{
					id: "ch5-p1-check-out",
					en: "to check out",
					sl: "izposoditi si (knjigo)",
				},
				{ id: "ch5-p1-return", en: "to return", sl: "vrniti" },
				{
					id: "ch5-p1-renew",
					en: "to renew",
					sl: "podaljšati izposojo",
				},
				{
					id: "ch5-p1-reading-room",
					en: "reading room",
					sl: "čitalnica",
				},
				{ id: "ch5-p1-shelf", en: "shelf", sl: "polica" },
				{ id: "ch5-p1-rare", en: "rare", sl: "redek" },
				{ id: "ch5-p1-valuable", en: "valuable", sl: "dragocen" },
				{ id: "ch5-p1-fine", en: "fine", sl: "zamudnina" },
			],
			grammar: [
				{
					id: "ch5-p1-g1",
					sentence:
						"The librarian is the person ___ helps you find books.",
					options: ["who", "which", "what"],
					correctAnswer: "who",
				},
				{
					id: "ch5-p1-g2",
					sentence: "This is the book ___ I borrowed yesterday.",
					options: ["which", "who", "whose"],
					correctAnswer: "which",
				},
				{
					id: "ch5-p1-g3",
					sentence:
						"The library lends not only books ___ also films.",
					options: ["but", "and", "or"],
					correctAnswer: "but",
				},
				{
					id: "ch5-p1-g4",
					sentence:
						"You can renew your books ___ the circulation desk.",
					options: ["at", "on", "of"],
					correctAnswer: "at",
				},
			],
			sentences: [
				"I need a library card to borrow books.",
				"The reading room is very quiet.",
				"You can renew the book online.",
				"The library has not only books but also games.",
			],
		},
		{
			id: "ch5-p2",
			title: "The Digital",
			words: [
				{ id: "ch5-p2-borrow", en: "to borrow", sl: "izposoditi si" },
				{ id: "ch5-p2-lend", en: "to lend", sl: "posoditi" },
				{
					id: "ch5-p2-download",
					en: "to download",
					sl: "prenesti s spleta",
				},
				{
					id: "ch5-p2-upload",
					en: "to upload",
					sl: "naložiti na splet",
				},
				{
					id: "ch5-p2-scroll",
					en: "to scroll",
					sl: "pomikati po zaslonu",
				},
				{ id: "ch5-p2-swipe", en: "to swipe", sl: "podrsati" },
				{ id: "ch5-p2-e-book", en: "e-book", sl: "e-knjiga" },
				{ id: "ch5-p2-screen", en: "screen", sl: "zaslon" },
				{ id: "ch5-p2-browse", en: "to browse", sl: "brskati" },
				{ id: "ch5-p2-device", en: "device", sl: "naprava" },
			],
			grammar: [
				{
					id: "ch5-p2-g1",
					sentence: "Can you ___ me your charger?",
					options: ["lend", "borrow", "lent"],
					correctAnswer: "lend",
				},
				{
					id: "ch5-p2-g2",
					sentence: "I ___ this e-book from the library last week.",
					options: ["borrowed", "lent", "lend"],
					correctAnswer: "borrowed",
				},
				{
					id: "ch5-p2-g3",
					sentence:
						"Millions of books ___ read on screens every day.",
					options: ["are", "is", "be"],
					correctAnswer: "are",
				},
				{
					id: "ch5-p2-g4",
					sentence: "This book ___ written in 1920.",
					options: ["was", "were", "is"],
					correctAnswer: "was",
				},
			],
			sentences: [
				"I usually read e-books on my phone.",
				"Can you lend me your tablet?",
				"This app was downloaded a million times.",
				"She is scrolling through the news.",
			],
		},
		{
			id: "ch5-p3",
			title: "Literature",
			words: [
				{ id: "ch5-p3-novel", en: "novel", sl: "roman" },
				{ id: "ch5-p3-author", en: "author", sl: "avtor" },
				{
					id: "ch5-p3-protagonist",
					en: "protagonist",
					sl: "glavni junak",
				},
				{ id: "ch5-p3-genre", en: "genre", sl: "literarna zvrst" },
				{ id: "ch5-p3-plot", en: "plot", sl: "zgodba" },
				{ id: "ch5-p3-chapter", en: "chapter", sl: "poglavje" },
				{ id: "ch5-p3-poem", en: "poem", sl: "pesem" },
				{ id: "ch5-p3-blurb", en: "blurb", sl: "opis na platnici" },
				{
					id: "ch5-p3-contemporary",
					en: "contemporary",
					sl: "sodoben",
				},
				{ id: "ch5-p3-work-of-art", en: "work of art", sl: "umetnina" },
			],
			grammar: [
				{
					id: "ch5-p3-g1",
					sentence:
						"In the novel, the protagonist ___ in a small town.",
					options: ["lives", "live", "living"],
					correctAnswer: "lives",
				},
				{
					id: "ch5-p3-g2",
					sentence:
						"___ the book carefully before you write the summary.",
					options: ["Read", "Reads", "Reading"],
					correctAnswer: "Read",
				},
				{
					id: "ch5-p3-g3",
					sentence: "___, read the blurb on the back cover.",
					options: ["First", "Finally", "Lastly"],
					correctAnswer: "First",
				},
				{
					id: "ch5-p3-g4",
					sentence: "Mark Twain ___ The Adventures of Tom Sawyer.",
					options: ["wrote", "written", "writing"],
					correctAnswer: "wrote",
				},
			],
			sentences: [
				"First read the blurb on the back.",
				"The protagonist is a brave young girl.",
				"This novel is a story about friendship.",
				"Finally write a short summary.",
			],
		},
		{
			id: "ch5-p4",
			title: "Once Upon a Time",
			words: [
				{ id: "ch5-p4-fable", en: "fable", sl: "basen" },
				{ id: "ch5-p4-fairy-tale", en: "fairy tale", sl: "pravljica" },
				{ id: "ch5-p4-statue", en: "statue", sl: "kip" },
				{ id: "ch5-p4-sword", en: "sword", sl: "meč" },
				{ id: "ch5-p4-palace", en: "palace", sl: "palača" },
				{ id: "ch5-p4-swallow", en: "swallow", sl: "lastovka" },
				{ id: "ch5-p4-ruby", en: "ruby", sl: "rubin" },
				{ id: "ch5-p4-weep", en: "to weep", sl: "jokati" },
				{ id: "ch5-p4-misery", en: "misery", sl: "beda" },
				{
					id: "ch5-p4-companion",
					en: "companion",
					sl: "spremljevalec",
				},
			],
			grammar: [
				{
					id: "ch5-p4-g1",
					sentence: "Yesterday we ___ a fairy tale in class.",
					options: ["studied", "studyed", "study"],
					correctAnswer: "studied",
				},
				{
					id: "ch5-p4-g2",
					sentence: "The prince ___ when he saw the poor people.",
					options: ["cried", "cryed", "cries"],
					correctAnswer: "cried",
				},
				{
					id: "ch5-p4-g3",
					sentence: "The bird ___ the ruby to a poor woman.",
					options: ["carried", "carryed", "carry"],
					correctAnswer: "carried",
				},
				{
					id: "ch5-p4-g4",
					sentence: "The statue ___ at the little swallow.",
					options: ["smiled", "smilled", "smile"],
					correctAnswer: "smiled",
				},
			],
			sentences: [
				"Once upon a time there lived a prince.",
				"The swallow stayed with the statue.",
				"The prince helped the poor people.",
				"The story ended sadly.",
			],
		},
	],
};
