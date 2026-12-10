import { describe, expect, it } from 'vitest';
import { drawNotes, shuffle } from './random';
import { allNoteNames } from './theory';

const aMinorPenta = ['A', 'C', 'D', 'E', 'G'];

describe('shuffle', () => {
	it('keeps the same items and does not modify the input', () => {
		const input = [1, 2, 3, 4, 5];
		const result = shuffle(input);
		expect([...result].sort()).toEqual(input);
		expect(input).toEqual([1, 2, 3, 4, 5]);
	});
});

describe('drawNotes', () => {
	it('picks distinct notes among all 12 notes', () => {
		for (let run = 0; run < 50; run++) {
			const notes = drawNotes(allNoteNames('Sharp'), 12, false);
			expect(new Set(notes).size).toBe(12);
		}
	});

	it('is capped at the pool size without duplicates', () => {
		expect([...drawNotes(aMinorPenta, 8, false)].sort()).toEqual([...aMinorPenta].sort());
	});

	it('allows duplicates when asked', () => {
		for (let run = 0; run < 50; run++) {
			const notes = drawNotes(aMinorPenta, 10, true);
			expect(notes).toHaveLength(10);
			expect(notes.every((n) => aMinorPenta.includes(n))).toBe(true);
		}
	});

	it('returns nothing from an empty pool', () => {
		expect(drawNotes([], 5, true)).toEqual([]);
	});
});
