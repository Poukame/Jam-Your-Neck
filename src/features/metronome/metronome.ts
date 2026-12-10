import { createContext, useContext } from 'react';

export interface Metronome {
	bpm: number;
	setBpm: (bpm: number) => void;
	isPlaying: boolean;
	togglePlay: () => void;
}

export const MetronomeContext = createContext<Metronome | null>(null);

export function useMetronome(): Metronome {
	const metronome = useContext(MetronomeContext);
	if (!metronome) throw new Error('useMetronome must be used inside <MetronomeProvider>');
	return metronome;
}
