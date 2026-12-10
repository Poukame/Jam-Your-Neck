import { Button } from '@chakra-ui/react';
import { LuPause, LuPlay } from 'react-icons/lu';
import { useMetronome } from './metronome';

export function StartMetronomeButton() {
	const { bpm, isPlaying, togglePlay } = useMetronome();

	return (
		<Button
			leftIcon={isPlaying ? <LuPause aria-hidden /> : <LuPlay aria-hidden />}
			colorScheme='blue'
			letterSpacing='wide'
			variant='outline'
			mt='8'
			aria-pressed={isPlaying}
			onClick={togglePlay}
		>
			{isPlaying ? 'Pause Metronome' : `Start Metronome @ ${bpm} BPM`}
		</Button>
	);
}
