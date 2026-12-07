import { useMemo, useSyncExternalStore } from "react";
import { TOTAL_PARTS } from "../data/chapters";
import {
	completePart,
	getChapterStars,
	getProgress,
	getTotalStars,
	isPartDone,
	subscribeProgress,
} from "../progress/progressStore";

// Napredek po delih za komponente. Se samodejno osveži ob vsaki spremembi,
// tudi če je aplikacija odprta v več zavihkih.
export function useProgress() {
	const snapshot = useSyncExternalStore(subscribeProgress, getProgress);

	return useMemo(() => {
		const { parts, issue } = snapshot;
		return {
			parts,
			issue,
			totalStars: getTotalStars(parts),
			maxStars: TOTAL_PARTS,
			isPartDone: (partId: string) => isPartDone(partId, parts),
			getChapterStars: (chapterId: string) =>
				getChapterStars(chapterId, parts),
			getBestScore: (partId: string) => parts[partId]?.bestScore ?? null,
			completePart,
		};
	}, [snapshot]);
}
