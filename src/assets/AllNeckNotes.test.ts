import { describe, expect, it } from 'vitest';
import { allNeckNotes } from './AllNeckNotes';
import { chordsFlat, chordsSharp } from './scale-function';

// Standard tuning, from the high e string (top of the neck) to the low E string.
const openStrings = ['E', 'B', 'G', 'D', 'A', 'E'];
const FRETS = 22;

describe('allNeckNotes', () => {
	it('has 6 strings in standard tuning, high e first', () => {
		expect(allNeckNotes.map((s) => s.id)).toEqual(['e', 'B', 'G', 'D', 'A', 'E']);
	});

	it.each(openStrings.map((open, stringNb) => [stringNb, open] as const))(
		'string %i (%s) follows the chromatic scale in both notations',
		(stringNb, open) => {
			const string = allNeckNotes[stringNb];
			const start = chordsSharp.indexOf(open);
			for (const [notation, chromatic] of [
				['Sharp', chordsSharp],
				['Flat', chordsFlat],
			] as const) {
				const notes = string[notation];
				expect(notes).toHaveLength(FRETS);
				const expected = Array.from({ length: FRETS }, (_, fret) => chromatic[(start + fret) % 12]);
				// The open high e string is written in lowercase to tell it apart from the low E.
				expect([notes[0].toUpperCase(), ...notes.slice(1)]).toEqual(expected);
			}
		},
	);

	it('writes the open high e string in lowercase', () => {
		expect(allNeckNotes[0].Sharp[0]).toBe('e');
		expect(allNeckNotes[0].Flat[0]).toBe('e');
		expect(allNeckNotes[5].Sharp[0]).toBe('E');
	});
});
