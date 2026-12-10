import { describe, expect, it } from 'vitest';
import {
	calcScale,
	chordsFlat,
	chordsSharp,
	generateRandomNotes,
	getScale,
	getSharpOrFlat,
	stepsCalc,
} from './scale-function';
import type { rootNote, scaleType, tone } from '../types';

function scale(type: scaleType, t: tone, notation: 'Sharp' | 'Flat', root: rootNote) {
	return calcScale(getScale(type, t), getSharpOrFlat(notation), root);
}

describe('getScale', () => {
	it('returns the interval pattern for each scale type and tone', () => {
		expect(getScale('Pentatonic', 'Minor')).toEqual([0, 3, 5, 7, 10]);
		expect(getScale('Pentatonic', 'Major')).toEqual([0, 2, 4, 7, 9]);
		expect(getScale('Diatonic', 'Minor')).toEqual([0, 2, 3, 5, 7, 8, 10]);
		expect(getScale('Diatonic', 'Major')).toEqual([0, 2, 4, 5, 7, 9, 11]);
	});
});

describe('getSharpOrFlat', () => {
	it('returns the chromatic scale in the chosen notation', () => {
		expect(getSharpOrFlat('Sharp')).toBe(chordsSharp);
		expect(getSharpOrFlat('Flat')).toBe(chordsFlat);
	});
});

describe('calcScale', () => {
	it('builds pentatonic scales', () => {
		expect(scale('Pentatonic', 'Minor', 'Sharp', 'A')).toEqual(['A', 'C', 'D', 'E', 'G']);
		expect(scale('Pentatonic', 'Major', 'Sharp', 'C')).toEqual(['C', 'D', 'E', 'G', 'A']);
		expect(scale('Pentatonic', 'Major', 'Sharp', 'F#')).toEqual(['F#', 'G#', 'A#', 'C#', 'D#']);
		expect(scale('Pentatonic', 'Minor', 'Sharp', 'G#')).toEqual(['G#', 'B', 'C#', 'D#', 'F#']);
	});

	it('builds diatonic scales', () => {
		expect(scale('Diatonic', 'Major', 'Sharp', 'C')).toEqual(['C', 'D', 'E', 'F', 'G', 'A', 'B']);
		expect(scale('Diatonic', 'Minor', 'Sharp', 'E')).toEqual(['E', 'F#', 'G', 'A', 'B', 'C', 'D']);
		expect(scale('Diatonic', 'Minor', 'Flat', 'Bb')).toEqual(['Bb', 'C', 'Db', 'Eb', 'F', 'Gb', 'Ab']);
		expect(scale('Diatonic', 'Major', 'Flat', 'Ab')).toEqual(['Ab', 'Bb', 'C', 'Db', 'Eb', 'F', 'G']);
	});

	it('works for every root note in both notations', () => {
		for (const notation of ['Sharp', 'Flat'] as const) {
			const notes = getSharpOrFlat(notation).slice(0, 12) as rootNote[];
			for (const root of notes) {
				const result = scale('Diatonic', 'Major', notation, root);
				expect(result).toHaveLength(7);
				expect(result[0]).toBe(root);
				expect(result.every((n) => typeof n === 'string')).toBe(true);
			}
		}
	});
});

describe('stepsCalc', () => {
	it('returns the interval formula of each scale', () => {
		expect(stepsCalc(getScale('Pentatonic', 'Minor'))).toBe('1.5 W W 1.5 W');
		expect(stepsCalc(getScale('Pentatonic', 'Major'))).toBe('W W 1.5 W 1.5');
		expect(stepsCalc(getScale('Diatonic', 'Minor'))).toBe('W H W W H W W');
		expect(stepsCalc(getScale('Diatonic', 'Major'))).toBe('W W H W W W H');
	});
});

describe('generateRandomNotes', () => {
	const aMinorPenta = ['A', 'C', 'D', 'E', 'G'];

	it('picks distinct notes among all 12 notes', () => {
		for (let run = 0; run < 50; run++) {
			const notes = generateRandomNotes(12, 'all', 'noDuplicate', 'Sharp', aMinorPenta);
			expect(notes).toHaveLength(12);
			expect(new Set(notes).size).toBe(12);
			expect(notes.every((n) => chordsSharp.includes(n as string))).toBe(true);
		}
	});

	it('uses the flat notation when asked', () => {
		const notes = generateRandomNotes(12, 'all', 'noDuplicate', 'Flat', aMinorPenta);
		expect([...notes].sort()).toEqual(chordsFlat.slice(0, 12).sort());
	});

	it('only uses notes from the generated scale, capped at the scale size without duplicates', () => {
		const notes = generateRandomNotes(8, 'calculated', 'noDuplicate', 'Sharp', aMinorPenta);
		expect([...notes].sort()).toEqual([...aMinorPenta].sort());
	});

	it('allows duplicates when asked', () => {
		for (let run = 0; run < 50; run++) {
			const notes = generateRandomNotes(10, 'calculated', 'allowDuplicate', 'Sharp', aMinorPenta);
			expect(notes).toHaveLength(10);
			expect(notes.every((n) => aMinorPenta.includes(n as string))).toBe(true);
		}
	});

	it('does not modify the scale it receives', () => {
		const input = [...aMinorPenta];
		generateRandomNotes(5, 'calculated', 'noDuplicate', 'Sharp', input);
		expect(input).toEqual(aMinorPenta);
	});
});
