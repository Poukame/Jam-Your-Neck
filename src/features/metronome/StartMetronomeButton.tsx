import { Button } from '@chakra-ui/react';
import { LuPause, LuPlay } from 'react-icons/lu';
import { useMetronome } from './metronome';

export function StartMetronomeButton() {
	const { bpm, isPlaying, togglePlay } = useMetronome();

	return (
		<Button colorPalette='blue' letterSpacing='wide' variant='outline' mt='8' onClick={togglePlay}>
			{isPlaying ? <LuPause aria-hidden /> : <LuPlay aria-hidden />}
			{isPlaying ? 'Pause Metronome' : `Start Metronome @ ${bpm} BPM`}
		</Button>
	);
}
