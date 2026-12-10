import { useMemo, useState } from 'react';
import { isBoolean, isIntegerBetween, oneOf, usePersistentState } from '../../hooks/usePersistentState';
import { drawNotes } from '../../lib/music/random';
import { allNoteNames } from '../../lib/music/theory';
import { useScaleSettings } from '../scale/scaleSettings';

export const MIN_NOTES = 2;
export const MAX_NOTES = 12;
export const NOTE_SOURCES = ['all', 'scale'] as const;
export type NoteSource = (typeof NOTE_SOURCES)[number];

export function useRandomNotes() {
	const { notation, scale } = useScaleSettings();
	const [count, setCount] = usePersistentState('randomCount', 5, isIntegerBetween(MIN_NOTES, MAX_NOTES));
	const [source, setSource] = usePersistentState<NoteSource>('randomSource', 'all', oneOf(NOTE_SOURCES));
	const [allowDuplicates, setAllowDuplicates] = usePersistentState('randomDuplicates', false, isBoolean);
	// Incremented to draw new notes with the same settings
	const [drawId, setDrawId] = useState(0);

	const pool = source === 'scale' ? scale.noteNames : allNoteNames(notation);
	const poolKey = pool.join(',');

	// New notes are drawn only on click or when a setting changes, not on every render
	const notes = useMemo(
		() => drawNotes(poolKey.split(','), count, allowDuplicates),
		// drawId is not used inside: changing it is what triggers a new draw
		// eslint-disable-next-line react-hooks/exhaustive-deps
		[poolKey, count, allowDuplicates, drawId],
	);

	return {
		notes,
		redraw: () => setDrawId((id) => id + 1),
		count,
		setCount,
		source,
		setSource,
		allowDuplicates,
		setAllowDuplicates,
	};
}
