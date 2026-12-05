import type { Chapter } from "../../models/chapter";

// Poglavje 7: Hit the Road (potovanja, promet, razlike med kulturami).
// Vsebina je povzeta po temah učbenika Angleščina 1, ne prepisana.
export const ch7: Chapter = {
	id: "ch7",
	number: 7,
	title: "Hit the Road",
	titleSl: "Na pot",
	description: "Potovanja, promet in razlike med kulturami.",
	parts: [
		{
			id: "ch7-p1",
			title: "Let's Pack Our Bags",
			words: [
				{ id: "ch7-p1-luggage", en: "luggage", sl: "prtljaga" },
				{ id: "ch7-p1-suitcase", en: "suitcase", sl: "kovček" },
				{ id: "ch7-p1-backpack", en: "backpack", sl: "nahrbtnik" },
				{ id: "ch7-p1-passport", en: "passport", sl: "potni list" },
				{ id: "ch7-p1-ticket", en: "ticket", sl: "vozovnica" },
				{ id: "ch7-p1-map", en: "map", sl: "zemljevid" },
				{ id: "ch7-p1-journey", en: "journey", sl: "potovanje" },
				{
					id: "ch7-p1-destination",
					en: "destination",
					sl: "cilj potovanja",
				},
				{ id: "ch7-p1-pack", en: "to pack", sl: "pakirati" },
				{
					id: "ch7-p1-sunscreen",
					en: "sunscreen",
					sl: "krema za sončenje",
				},
			],
			grammar: [
				{
					id: "ch7-p1-g1",
					sentence: "There ___ a passport in my bag.",
					options: ["is", "are", "am"],
					correctAnswer: "is",
				},
				{
					id: "ch7-p1-g2",
					sentence: "I need ___ sunscreen for the beach.",
					options: ["some", "any", "a"],
					correctAnswer: "some",
				},
				{
					id: "ch7-p1-g3",
					sentence: "Do you have ___ tickets?",
					options: ["any", "some", "a"],
					correctAnswer: "any",
				},
				{
					id: "ch7-p1-g4",
					sentence: "She packed ___ umbrella.",
					options: ["an", "a", "some"],
					correctAnswer: "an",
				},
			],
			sentences: [
				"We are packing our bags today.",
				"Do not forget your passport.",
				"There is a map in the backpack.",
				"I have already bought the tickets.",
			],
		},
		{
			id: "ch7-p2",
			title: "Differences Make Us Special",
			words: [
				{ id: "ch7-p2-difference", en: "difference", sl: "razlika" },
				{ id: "ch7-p2-culture", en: "culture", sl: "kultura" },
				{ id: "ch7-p2-custom", en: "custom", sl: "običaj" },
				{ id: "ch7-p2-language", en: "language", sl: "jezik" },
				{ id: "ch7-p2-tradition", en: "tradition", sl: "tradicija" },
				{ id: "ch7-p2-foreign", en: "foreign", sl: "tuj" },
				{ id: "ch7-p2-similar", en: "similar", sl: "podoben" },
				{ id: "ch7-p2-unique", en: "unique", sl: "edinstven" },
				{ id: "ch7-p2-abroad", en: "abroad", sl: "v tujini" },
				{ id: "ch7-p2-border", en: "border", sl: "meja" },
			],
			grammar: [
				{
					id: "ch7-p2-g1",
					sentence: "Slovenia is ___ than Italy.",
					options: ["smaller", "smallest", "small"],
					correctAnswer: "smaller",
				},
				{
					id: "ch7-p2-g2",
					sentence: "This is the ___ city I have visited.",
					options: ["most beautiful", "more beautiful", "beautiful"],
					correctAnswer: "most beautiful",
				},
				{
					id: "ch7-p2-g3",
					sentence: "English is ___ for me than German.",
					options: ["easier", "easiest", "easy"],
					correctAnswer: "easier",
				},
				{
					id: "ch7-p2-g4",
					sentence: "Travelling is ___ than staying home.",
					options: [
						"more interesting",
						"most interesting",
						"interesting",
					],
					correctAnswer: "more interesting",
				},
			],
			sentences: [
				"Every culture is special in its own way.",
				"This tradition is older than ours.",
				"He speaks three foreign languages.",
				"We should respect other customs.",
			],
		},
		{
			id: "ch7-p3",
			title: "It's a Hard Road",
			words: [
				{ id: "ch7-p3-road", en: "road", sl: "cesta" },
				{ id: "ch7-p3-traffic", en: "traffic", sl: "promet" },
				{ id: "ch7-p3-highway", en: "highway", sl: "avtocesta" },
				{ id: "ch7-p3-direction", en: "direction", sl: "smer" },
				{ id: "ch7-p3-distance", en: "distance", sl: "razdalja" },
				{ id: "ch7-p3-driver", en: "driver", sl: "voznik" },
				{ id: "ch7-p3-arrive", en: "to arrive", sl: "prispeti" },
				{ id: "ch7-p3-drive", en: "to drive", sl: "voziti" },
				{ id: "ch7-p3-tired", en: "tired", sl: "utrujen" },
				{ id: "ch7-p3-flat-tyre", en: "flat tyre", sl: "predrta guma" },
			],
			grammar: [
				{
					id: "ch7-p3-g1",
					sentence: "We ___ for six hours yesterday.",
					options: ["drove", "drived", "drive"],
					correctAnswer: "drove",
				},
				{
					id: "ch7-p3-g2",
					sentence: "They ___ late at night.",
					options: ["arrived", "arrive", "arriving"],
					correctAnswer: "arrived",
				},
				{
					id: "ch7-p3-g3",
					sentence: "The traffic ___ very bad.",
					options: ["was", "were", "is"],
					correctAnswer: "was",
				},
				{
					id: "ch7-p3-g4",
					sentence: "I ___ not find the right direction.",
					options: ["did", "do", "does"],
					correctAnswer: "did",
				},
			],
			sentences: [
				"The journey was long and tiring.",
				"We got lost on the highway.",
				"There was a lot of traffic today.",
				"Turn left at the next crossroads.",
			],
		},
		{
			id: "ch7-p4",
			title: "Mind the Gap",
			words: [
				{ id: "ch7-p4-platform", en: "platform", sl: "peron" },
				{ id: "ch7-p4-station", en: "station", sl: "postaja" },
				{
					id: "ch7-p4-underground",
					en: "underground",
					sl: "podzemna železnica",
				},
				{ id: "ch7-p4-catch", en: "to catch", sl: "ujeti (vlak)" },
				{ id: "ch7-p4-miss", en: "to miss", sl: "zamuditi (vlak)" },
				{ id: "ch7-p4-delay", en: "delay", sl: "zamuda" },
				{ id: "ch7-p4-departure", en: "departure", sl: "odhod" },
				{ id: "ch7-p4-arrival", en: "arrival", sl: "prihod" },
				{ id: "ch7-p4-fare", en: "fare", sl: "vozovnina" },
				{ id: "ch7-p4-timetable", en: "timetable", sl: "vozni red" },
			],
			grammar: [
				{
					id: "ch7-p4-g1",
					sentence: "The train is ___ at platform two.",
					options: ["arriving", "arrive", "arrived"],
					correctAnswer: "arriving",
				},
				{
					id: "ch7-p4-g2",
					sentence: "Mind the gap ___ the train and the platform.",
					options: ["between", "among", "in"],
					correctAnswer: "between",
				},
				{
					id: "ch7-p4-g3",
					sentence: "We are waiting ___ the station.",
					options: ["at", "on", "of"],
					correctAnswer: "at",
				},
				{
					id: "ch7-p4-g4",
					sentence: "Hurry up, we ___ missing the bus!",
					options: ["are", "is", "am"],
					correctAnswer: "are",
				},
			],
			sentences: [
				"The train leaves in five minutes.",
				"We are standing on the platform.",
				"I missed the last bus home.",
				"Please check the timetable first.",
			],
		},
	],
};

export default ch7;


