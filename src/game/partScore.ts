import type { GameResult } from "../models/game";

export interface PartScore {
	correct: number; // pravilni odgovori v prvem poskusu
	total: number; // vsi ocenjeni elementi
	score: number; // delež pravilnih (0–1), shrani se kot bestScore
}

// Rezultat dela iz vseh vaj, ki jih je dijak rešil zapored.
// Spomin ne preverja znanja, zato ne šteje v oceno.
export function getPartScore(results: readonly GameResult[]): PartScore {
	let correct = 0;
	let total = 0;
	for (const result of results) {
		if (result.gameType === "memory") continue;
		correct += result.firstTryCorrect;
		total += result.totalItems;
	}
	return { correct, total, score: total === 0 ? 1 : correct / total };
}
