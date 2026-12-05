import type { GrammarPractice } from "./grammar";
import type { Word } from "./word";

// Del poglavja = ena lekcija iz učbenika (8–10 besed + vaje).
// Besede so tipa Word (z id-ji), da jih igre lahko uporabijo prek
// useGameSession (part.words namesto starega wordsById).
export interface Part {
	id: string; // npr. "ch7-p1"
	title: string; // angleški naslov iz učbenika
	words: Word[]; // ključno besedišče dela (8–10)
	grammar: GrammarPractice[]; // vaje za "Dopolni" (3–4)
	sentences: string[]; // povedi za "Sestavi poved" (3–4)
}

// Poglavje iz ucbenika (9 poglavij × 4 deli).
export interface Chapter {
	id: string; // npr. "ch7"
	number: number; // zaporedna številka poglavja (1–9)
	title: string; // angleški naslov poglavja
	titleSl: string; // slovenski naslov poglavja
	description?: string; // optional opis za kartico poglavja
	parts: Part[]; // štirje deli
}

