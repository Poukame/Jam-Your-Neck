/**
 * Music theory used by the app: note names, scales, intervals and the notes of the guitar neck.
 * Notes are handled as pitch classes (0-11, counted from A) and only turned into names for display.
 */

export type Notation = 'Sharp' | 'Flat';
export type Tone = 'Minor' | 'Major';
export type ScaleType = 'Pentatonic' | 'Diatonic';
/** 0 = A, 1 = A#/Bb … 11 = G#/Ab */
export type PitchClass = number;

export const NOTATIONS: readonly Notation[] = ['Sharp', 'Flat'];
export const TONES: readonly Tone[] = ['Minor', 'Major'];
export const SCALE_TYPES: readonly ScaleType[] = ['Pentatonic', 'Diatonic'];

const NOTE_NAMES: Record<Notation, readonly string[]> = {
	Sharp: ['A', 'A#', 'B', 'C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#'],
	Flat: ['A', 'Bb', 'B', 'C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab'],
};

/** Semitones from the root note */
const SCALE_INTERVALS: Record<ScaleType, Record<Tone, readonly number[]>> = {
	Pentatonic: {
		Minor: [0, 3, 5, 7, 10],
		Major: [0, 2, 4, 7, 9],
	},
	Diatonic: {
		Minor: [0, 2, 3, 5, 7, 8, 10],
		Major: [0, 2, 4, 5, 7, 9, 11],
	},
};

/** Open strings in standard tuning, from the high e string (top of the neck) to the low E string */
export const STANDARD_TUNING: readonly PitchClass[] = [7, 2, 10, 5, 0, 7];
export const FRET_COUNT = 22;

export function isPitchClass(value: unknown): value is PitchClass {
	return Number.isInteger(value) && (value as number) >= 0 && (value as number) < 12;
}

export function noteName(pitchClass: PitchClass, notation: Notation): string {
	return NOTE_NAMES[notation][((pitchClass % 12) + 12) % 12];
}

/** The 12 note names, starting from A */
export function allNoteNames(notation: Notation): string[] {
	return [...NOTE_NAMES[notation]];
}

export function scaleIntervals(type: ScaleType, tone: Tone): readonly number[] {
	return SCALE_INTERVALS[type][tone];
}

export function scalePitchClasses(root: PitchClass, type: ScaleType, tone: Tone): PitchClass[] {
	return scaleIntervals(type, tone).map((interval) => (root + interval) % 12);
}

export function scaleNoteNames(root: PitchClass, type: ScaleType, tone: Tone, notation: Notation): string[] {
	return scalePitchClasses(root, type, tone).map((pc) => noteName(pc, notation));
}

const STEP_NAMES: Record<number, string> = { 1: 'H', 2: 'W', 3: '1.5' };

/** Steps between consecutive notes up to the octave, e.g. "W W H W W W H" for a major scale */
export function intervalFormula(intervals: readonly number[]): string {
	return intervals
		.map((interval, index) => (intervals[index + 1] ?? 12) - interval)
		.map((step) => STEP_NAMES[step] ?? String(step))
		.join(' ');
}

/** Pitch class of every fret (0 = open string) of every string */
export function neckPitchClasses(
	tuning: readonly PitchClass[] = STANDARD_TUNING,
	fretCount = FRET_COUNT,
): PitchClass[][] {
	return tuning.map((open) => Array.from({ length: fretCount }, (_, fret) => (open + fret) % 12));
}
