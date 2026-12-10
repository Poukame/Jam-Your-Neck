/** Fisher-Yates shuffle, returns a new array */
export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
	const result = [...items];
	for (let i = result.length - 1; i > 0; i--) {
		const j = Math.floor(random() * (i + 1));
		[result[i], result[j]] = [result[j], result[i]];
	}
	return result;
}

/**
 * Draws `count` random notes from `pool`.
 * Without duplicates, it can't draw more notes than the pool holds.
 */
export function drawNotes(
	pool: readonly string[],
	count: number,
	allowDuplicates: boolean,
	random: () => number = Math.random,
): string[] {
	if (pool.length === 0) return [];
	if (!allowDuplicates) return shuffle(pool, random).slice(0, count);
	return Array.from({ length: count }, () => pool[Math.floor(random() * pool.length)]);
}
