// Začasni prikazni podatki samo za videz novih strani (brez prave logike).
// Prava vsebina pride iz data/chapters (B1) in napredek iz progressStore (B2).
export interface MockChapter {
	number: number;
	title: string;
	titleSl: string;
	description: string;
	parts: string[]; // 4 naslovi delov iz učbenika
	earned: number; // koliko delov je "rešenih" (samo prikaz, 0–4)
}

const PLACEHOLDER_SL = "[SL naslov]";
const PLACEHOLDER_DESC = "[opis — ena vrstica, odrezana]";

export const mockChapters: MockChapter[] = [
	{
		number: 1,
		title: "All Different, All Equal",
		titleSl: PLACEHOLDER_SL,
		description: PLACEHOLDER_DESC,
		parts: [
			"A Colourful and Multi-Ethnic Europe",
			"Nationality Stereotypes",
			"A Multilingual Europe",
			"The Dictionary",
		],
		earned: 4,
	},
	{
		number: 2,
		title: "Knowing Me, Knowing You",
		titleSl: PLACEHOLDER_SL,
		description: PLACEHOLDER_DESC,
		parts: [
			"Teenagers' Personalities",
			"Teenager Styles",
			"What Does it Sound Like?",
			"The Sooner, the Better",
		],
		earned: 2,
	},
	{
		number: 3,
		title: "A Day in My Life",
		titleSl: PLACEHOLDER_SL,
		description: PLACEHOLDER_DESC,
		parts: [
			"Daily Routine",
			"A Day in Paradise",
			"At a Bus Station",
			"Present Time",
		],
		earned: 1,
	},
	{
		number: 4,
		title: "There's Nothing Like Home",
		titleSl: PLACEHOLDER_SL,
		description: PLACEHOLDER_DESC,
		parts: [
			"Family Matters",
			"Family is a Bond Forever",
			"Festive Feelings",
			"His Cousin's Family Abroad",
		],
		earned: 0,
	},
	{
		number: 5,
		title: "Lonely? So What, Read a Book",
		titleSl: PLACEHOLDER_SL,
		description: PLACEHOLDER_DESC,
		parts: ["The Library", "The Digital", "Literature", "Once Upon a Time"],
		earned: 3,
	},
	{
		number: 6,
		title: "On the Sunny Side of the Alps",
		titleSl: PLACEHOLDER_SL,
		description: PLACEHOLDER_DESC,
		parts: [
			"Experience Slovenia",
			"Come Visit Me Soon",
			"Slovenian Cuisine",
			"Future Comes Soon Enough",
		],
		earned: 2,
	},
	{
		number: 7,
		title: "Hit the Road",
		titleSl: PLACEHOLDER_SL,
		description: PLACEHOLDER_DESC,
		parts: [
			"Let's Pack Our Bags",
			"Differences Make Us Special",
			"It's a Hard Road",
			"Mind the Gap",
		],
		earned: 0,
	},
	{
		number: 8,
		title: "Good Health Is Above Wealth",
		titleSl: PLACEHOLDER_SL,
		description: PLACEHOLDER_DESC,
		parts: [
			"A Wise Old Man Once Said",
			"Think Pink",
			"Old Habits Die Hard",
			"With or Without a Shopping List?",
		],
		earned: 2,
	},
	{
		number: 9,
		title: "Life Is Beautiful",
		titleSl: PLACEHOLDER_SL,
		description: PLACEHOLDER_DESC,
		parts: [
			"Looking After Yourself",
			"Extreme Sports",
			"Teenagers in the Virtual World",
			"Am I Independent?",
		],
		earned: 0,
	},
];

export const PARTS_PER_CHAPTER = 4;
export const TOTAL_STARS = mockChapters.length * PARTS_PER_CHAPTER; // 36
export const EARNED_STARS = mockChapters.reduce((sum, c) => sum + c.earned, 0); // 14

// Za gumb "Nadaljuj" – prvi nerešen del (samo prikaz).
export const CONTINUE_LABEL = "Poglavje 2 · What Does it Sound Like?";
