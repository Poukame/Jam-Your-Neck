import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { isIntegerBetween, usePersistentState } from '../../hooks/usePersistentState';
import { MetronomeEngine } from './MetronomeEngine';
import { DEFAULT_BPM, MAX_BPM, MIN_BPM } from './scheduler';
import { MetronomeContext, type Metronome } from './metronome';

/** Shared by the Metronome and Note Randomizer tabs, so both control the same metronome */
export function MetronomeProvider({ children }: { children: ReactNode }) {
	const [engine] = useState(() => new MetronomeEngine());
	const [bpm, setBpm] = usePersistentState('bpm', DEFAULT_BPM, isIntegerBetween(MIN_BPM, MAX_BPM));
	const [isPlaying, setIsPlaying] = useState(false);

	useEffect(() => engine.setBpm(bpm), [engine, bpm]);
	useEffect(() => () => engine.dispose(), [engine]);

	const togglePlay = useCallback(() => {
		if (isPlaying) {
			engine.stop();
			setIsPlaying(false);
		} else {
			setIsPlaying(true);
			engine.start().catch(() => setIsPlaying(false));
		}
	}, [engine, isPlaying]);

	const value = useMemo<Metronome>(
		() => ({ bpm, setBpm, isPlaying, togglePlay }),
		[bpm, setBpm, isPlaying, togglePlay],
	);

	return <MetronomeContext.Provider value={value}>{children}</MetronomeContext.Provider>;
}
