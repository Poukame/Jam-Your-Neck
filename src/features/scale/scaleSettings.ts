import { createContext, useContext } from 'react';
import type { Notation, PitchClass, ScaleType, Tone } from '../../lib/music/theory';

export interface ScaleSettings {
	root: PitchClass;
	scaleType: ScaleType;
	tone: Tone;
	notation: Notation;
	showAllNotes: boolean;
	showRootMarker: boolean;
	setRoot: (root: PitchClass) => void;
	setScaleType: (type: ScaleType) => void;
	setTone: (tone: Tone) => void;
	setNotation: (notation: Notation) => void;
	toggleShowAllNotes: () => void;
	toggleRootMarker: () => void;
	/** Derived from the settings above */
	scale: {
		pitchClasses: PitchClass[];
		noteNames: string[];
		rootName: string;
		intervals: string;
	};
}

export const ScaleSettingsContext = createContext<ScaleSettings | null>(null);

export function useScaleSettings(): ScaleSettings {
	const settings = useContext(ScaleSettingsContext);
	if (!settings) throw new Error('useScaleSettings must be used inside <ScaleSettingsProvider>');
	return settings;
}
