import { useMemo, type ReactNode } from 'react';
import {
	NOTATIONS,
	SCALE_TYPES,
	TONES,
	intervalFormula,
	isPitchClass,
	noteName,
	scaleIntervals,
	scaleNoteNames,
	scalePitchClasses,
} from '../../lib/music/theory';
import { isBoolean, oneOf, usePersistentState } from '../../hooks/usePersistentState';
import { ScaleSettingsContext, type ScaleSettings } from './scaleSettings';

const C = 3;

export function ScaleSettingsProvider({ children }: { children: ReactNode }) {
	const [root, setRoot] = usePersistentState('root', C, isPitchClass);
	const [scaleType, setScaleType] = usePersistentState('scaleType', SCALE_TYPES[0], oneOf(SCALE_TYPES));
	const [tone, setTone] = usePersistentState('tone', TONES[0], oneOf(TONES));
	const [notation, setNotation] = usePersistentState('notation', NOTATIONS[0], oneOf(NOTATIONS));
	const [showAllNotes, setShowAllNotes] = usePersistentState('showAllNotes', false, isBoolean);
	const [showRootMarker, setShowRootMarker] = usePersistentState('showRootMarker', true, isBoolean);

	const value = useMemo<ScaleSettings>(
		() => ({
			root,
			scaleType,
			tone,
			notation,
			showAllNotes,
			showRootMarker,
			setRoot,
			setScaleType,
			setTone,
			setNotation,
			toggleShowAllNotes: () => setShowAllNotes((show) => !show),
			toggleRootMarker: () => setShowRootMarker((show) => !show),
			scale: {
				pitchClasses: scalePitchClasses(root, scaleType, tone),
				noteNames: scaleNoteNames(root, scaleType, tone, notation),
				rootName: noteName(root, notation),
				intervals: intervalFormula(scaleIntervals(scaleType, tone)),
			},
		}),
		[
			root,
			scaleType,
			tone,
			notation,
			showAllNotes,
			showRootMarker,
			setRoot,
			setScaleType,
			setTone,
			setNotation,
			setShowAllNotes,
			setShowRootMarker,
		],
	);

	return <ScaleSettingsContext.Provider value={value}>{children}</ScaleSettingsContext.Provider>;
}
