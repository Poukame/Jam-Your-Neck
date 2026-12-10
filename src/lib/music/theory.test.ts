import { describe, expect, it } from 'vitest';
import {
	allNoteNames,
	intervalFormula,
	isPitchClass,
	neckPitchClasses,
	noteName,
	scaleIntervals,
	scaleNoteNames,
	scalePitchClasses,
} from './theory';

const A = 0,
	B = 2,
	C = 3,
	E = 7,
	F_SHARP = 9,
	G_SHARP = 11,
	A_FLAT = 11,
	B_FLAT = 1;

describe('noteName', () => {
	it('names pitch classes in both notations', () => {
		expect(allNoteNames('Sharp')).toEqual(['A', 'A#', 'B', 'C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#']);
		expect(allNoteNames('Flat')).toEqual(['A', 'Bb', 'B', 'C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab']);
		expect(noteName(13, 'Sharp')).toBe('A#');
	});
});

describe('scales', () => {
	it('returns the interval pattern for each scale type and tone', () => {
		expect(scaleIntervals('Pentatonic', 'Minor')).toEqual([0, 3, 5, 7, 10]);
		expect(scaleIntervals('Pentatonic', 'Major')).toEqual([0, 2, 4, 7, 9]);
		expect(scaleIntervals('Diatonic', 'Minor')).toEqual([0, 2, 3, 5, 7, 8, 10]);
		expect(scaleIntervals('Diatonic', 'Major')).toEqual([0, 2, 4, 5, 7, 9, 11]);
	});

	it('builds pentatonic scales', () => {
		expect(scaleNoteNames(A, 'Pentatonic', 'Minor', 'Sharp')).toEqual(['A', 'C', 'D', 'E', 'G']);
		expect(scaleNoteNames(C, 'Pentatonic', 'Major', 'Sharp')).toEqual(['C', 'D', 'E', 'G', 'A']);
		expect(scaleNoteNames(F_SHARP, 'Pentatonic', 'Major', 'Sharp')).toEqual(['F#', 'G#', 'A#', 'C#', 'D#']);
		expect(scaleNoteNames(G_SHARP, 'Pentatonic', 'Minor', 'Sharp')).toEqual(['G#', 'B', 'C#', 'D#', 'F#']);
	});

	it('builds diatonic scales', () => {
		expect(scaleNoteNames(C, 'Diatonic', 'Major', 'Sharp')).toEqual(['C', 'D', 'E', 'F', 'G', 'A', 'B']);
		expect(scaleNoteNames(E, 'Diatonic', 'Minor', 'Sharp')).toEqual(['E', 'F#', 'G', 'A', 'B', 'C', 'D']);
		expect(scaleNoteNames(B_FLAT, 'Diatonic', 'Minor', 'Flat')).toEqual(['Bb', 'C', 'Db', 'Eb', 'F', 'Gb', 'Ab']);
		expect(scaleNoteNames(A_FLAT, 'Diatonic', 'Major', 'Flat')).toEqual(['Ab', 'Bb', 'C', 'Db', 'Eb', 'F', 'G']);
	});

	it('wraps around the octave', () => {
		expect(scalePitchClasses(B, 'Pentatonic', 'Minor')).toEqual([2, 5, 7, 9, 0]);
	});
});

describe('intervalFormula', () => {
	it('returns the interval formula of each scale', () => {
		expect(intervalFormula(scaleIntervals('Pentatonic', 'Minor'))).toBe('1.5 W W 1.5 W');
		expect(intervalFormula(scaleIntervals('Pentatonic', 'Major'))).toBe('W W 1.5 W 1.5');
		expect(intervalFormula(scaleIntervals('Diatonic', 'Minor'))).toBe('W H W W H W W');
		expect(intervalFormula(scaleIntervals('Diatonic', 'Major'))).toBe('W W H W W W H');
	});
});

describe('neckPitchClasses', () => {
	it('has 6 strings of 22 frets in standard tuning, high e first', () => {
		const neck = neckPitchClasses();
		expect(neck).toHaveLength(6);
		expect(neck.every((string) => string.length === 22)).toBe(true);
		expect(neck.map((string) => noteName(string[0], 'Sharp'))).toEqual(['E', 'B', 'G', 'D', 'A', 'E']);
	});

	it('follows the chromatic scale along each string', () => {
		const lowE = neckPitchClasses()[5];
		expect(lowE.slice(0, 13).map((pc) => noteName(pc, 'Sharp'))).toEqual([
			'E',
			'F',
			'F#',
			'G',
			'G#',
			'A',
			'A#',
			'B',
			'C',
			'C#',
			'D',
			'D#',
			'E',
		]);
	});

	it('supports other tunings', () => {
		const dropD = [7, 2, 10, 5, 0, 5];
		expect(noteName(neckPitchClasses(dropD)[5][0], 'Sharp')).toBe('D');
	});
});

describe('isPitchClass', () => {
	it('accepts only integers from 0 to 11', () => {
		expect([0, 11].every(isPitchClass)).toBe(true);
		expect([-1, 12, 1.5, '3', null].some(isPitchClass)).toBe(false);
	});
});
