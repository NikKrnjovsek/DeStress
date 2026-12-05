import type { Chapter } from "../../models/chapter";

// Poglavje 9: Life Is Beautiful (skrb zase, ekstremni športi, splet, samostojnost).
// Vsebina je povzeta po temah učbenika Angleščina 1, ne prepisana.
export const ch9: Chapter = {
	id: "ch9",
	number: 9,
	title: "Life Is Beautiful",
	titleSl: "Življenje je lepo",
	description: "Skrb zase, ekstremni športi, splet in samostojnost.",
	parts: [
		{
			id: "ch9-p1",
			title: "Looking After Yourself",
			words: [
				{
					id: "ch9-p1-look-after",
					en: "to look after",
					sl: "skrbeti za",
				},
				{ id: "ch9-p1-yourself", en: "yourself", sl: "sebe" },
				{ id: "ch9-p1-sleep", en: "sleep", sl: "spanje" },
				{
					id: "ch9-p1-wellbeing",
					en: "wellbeing",
					sl: "dobro počutje",
				},
				{
					id: "ch9-p1-take-care",
					en: "to take care",
					sl: "poskrbeti",
				},
				{ id: "ch9-p1-hygiene", en: "hygiene", sl: "higiena" },
				{ id: "ch9-p1-protect", en: "to protect", sl: "zaščititi" },
				{ id: "ch9-p1-stress", en: "stress", sl: "stres" },
				{ id: "ch9-p1-breathe", en: "to breathe", sl: "dihati" },
				{ id: "ch9-p1-break", en: "break", sl: "odmor" },
			],
			grammar: [
				{
					id: "ch9-p1-g1",
					sentence: "You should take care of ___.",
					options: ["yourself", "you", "your"],
					correctAnswer: "yourself",
				},
				{
					id: "ch9-p1-g2",
					sentence: "I hurt ___ while running.",
					options: ["myself", "me", "my"],
					correctAnswer: "myself",
				},
				{
					id: "ch9-p1-g3",
					sentence: "She taught ___ to swim.",
					options: ["herself", "her", "she"],
					correctAnswer: "herself",
				},
				{
					id: "ch9-p1-g4",
					sentence: "We should look after ___.",
					options: ["ourselves", "us", "our"],
					correctAnswer: "ourselves",
				},
			],
			sentences: [
				"Take good care of yourself.",
				"I need some time for myself.",
				"Looking after your body is important.",
				"She made herself a healthy breakfast.",
			],
		},
		{
			id: "ch9-p2",
			title: "Extreme Sports",
			words: [
				{ id: "ch9-p2-extreme", en: "extreme", sl: "ekstremen" },
				{
					id: "ch9-p2-adventure",
					en: "adventure",
					sl: "dogodivščina",
				},
				{ id: "ch9-p2-risk", en: "risk", sl: "tveganje" },
				{ id: "ch9-p2-brave", en: "brave", sl: "pogumen" },
				{ id: "ch9-p2-climb", en: "to climb", sl: "plezati" },
				{ id: "ch9-p2-dive", en: "to dive", sl: "potapljati se" },
				{ id: "ch9-p2-helmet", en: "helmet", sl: "čelada" },
				{ id: "ch9-p2-dangerous", en: "dangerous", sl: "nevaren" },
				{ id: "ch9-p2-thrill", en: "thrill", sl: "vznemirjenje" },
				{
					id: "ch9-p2-skydiving",
					en: "skydiving",
					sl: "skok s padalom",
				},
			],
			grammar: [
				{
					id: "ch9-p2-g1",
					sentence: "He loves ___ mountains.",
					options: ["climbing", "climb", "climbed"],
					correctAnswer: "climbing",
				},
				{
					id: "ch9-p2-g2",
					sentence: "I would like ___ skydiving one day.",
					options: ["to try", "trying", "try"],
					correctAnswer: "to try",
				},
				{
					id: "ch9-p2-g3",
					sentence: "They enjoy ___ extreme sports.",
					options: ["doing", "do", "to do"],
					correctAnswer: "doing",
				},
				{
					id: "ch9-p2-g4",
					sentence: "It is dangerous ___ without a helmet.",
					options: ["to ride", "riding", "ride"],
					correctAnswer: "to ride",
				},
			],
			sentences: [
				"Extreme sports can be very dangerous.",
				"She enjoys climbing high mountains.",
				"You must wear a helmet for safety.",
				"I want to try something new.",
			],
		},
		{
			id: "ch9-p3",
			title: "Teenagers in the Virtual World",
			words: [
				{
					id: "ch9-p3-social-media",
					en: "social media",
					sl: "družbena omrežja",
				},
				{ id: "ch9-p3-screen", en: "screen", sl: "zaslon" },
				{ id: "ch9-p3-online", en: "online", sl: "na spletu" },
				{ id: "ch9-p3-post", en: "to post", sl: "objaviti" },
				{ id: "ch9-p3-share", en: "to share", sl: "deliti" },
				{ id: "ch9-p3-privacy", en: "privacy", sl: "zasebnost" },
				{ id: "ch9-p3-password", en: "password", sl: "geslo" },
				{ id: "ch9-p3-follower", en: "follower", sl: "sledilec" },
				{ id: "ch9-p3-addicted", en: "addicted", sl: "zasvojen" },
				{ id: "ch9-p3-scroll", en: "to scroll", sl: "drsati" },
			],
			grammar: [
				{
					id: "ch9-p3-g1",
					sentence: "I ___ spent too much time online today.",
					options: ["have", "has", "am"],
					correctAnswer: "have",
				},
				{
					id: "ch9-p3-g2",
					sentence: "You ___ protect your privacy.",
					options: ["should", "shouldn't", "won't"],
					correctAnswer: "should",
				},
				{
					id: "ch9-p3-g3",
					sentence: "She ___ posted a new photo.",
					options: ["has", "have", "is"],
					correctAnswer: "has",
				},
				{
					id: "ch9-p3-g4",
					sentence: "We ___ share our passwords.",
					options: ["shouldn't", "should", "can"],
					correctAnswer: "shouldn't",
				},
			],
			sentences: [
				"Teenagers spend hours on social media.",
				"You should not share your password.",
				"She has many followers online.",
				"Be careful about your privacy.",
			],
		},
		{
			id: "ch9-p4",
			title: "Am I Independent?",
			words: [
				{
					id: "ch9-p4-independent",
					en: "independent",
					sl: "samostojen",
				},
				{
					id: "ch9-p4-responsible",
					en: "responsible",
					sl: "odgovoren",
				},
				{ id: "ch9-p4-decide", en: "to decide", sl: "odločiti se" },
				{ id: "ch9-p4-decision", en: "decision", sl: "odločitev" },
				{
					id: "ch9-p4-rely-on",
					en: "to rely on",
					sl: "zanašati se na",
				},
				{ id: "ch9-p4-freedom", en: "freedom", sl: "svoboda" },
				{ id: "ch9-p4-adult", en: "adult", sl: "odrasel" },
				{ id: "ch9-p4-manage", en: "to manage", sl: "zmoči" },
				{ id: "ch9-p4-mature", en: "mature", sl: "zrel" },
				{ id: "ch9-p4-future", en: "future", sl: "prihodnost" },
			],
			grammar: [
				{
					id: "ch9-p4-g1",
					sentence: "If I work hard, I ___ succeed.",
					options: ["will", "would", "am"],
					correctAnswer: "will",
				},
				{
					id: "ch9-p4-g2",
					sentence: "She ___ make her own decisions now.",
					options: ["can", "cans", "could not"],
					correctAnswer: "can",
				},
				{
					id: "ch9-p4-g3",
					sentence: "When I grow up, I ___ live alone.",
					options: ["will", "would", "am"],
					correctAnswer: "will",
				},
				{
					id: "ch9-p4-g4",
					sentence: "An adult ___ be responsible.",
					options: ["must", "musts", "can't"],
					correctAnswer: "must",
				},
			],
			sentences: [
				"I can make my own decisions.",
				"Being independent means being responsible.",
				"If you try, you will manage it.",
				"I am ready for the future.",
			],
		},
	],
};

export default ch9;
