import { shuffle } from "./shuffle";

// Naključno izbere od min do max elementov (brez ponavljanja).
// Če jih je na voljo manj, vrne vse, v premešanem vrstnem redu.
export function sample<T>(items: T[], min: number, max = min) {
	const count = min + Math.floor(Math.random() * (max - min + 1));
	return shuffle(items).slice(0, count);
}
