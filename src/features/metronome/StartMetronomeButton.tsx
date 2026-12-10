import { Button } from '@chakra-ui/react';
import { Icon } from '@iconify/react';
import { useMetronome } from './metronome';

export function StartMetronomeButton() {
	const { bpm, isPlaying, togglePlay } = useMetronome();

	return (
		<Button
			leftIcon={<Icon icon={isPlaying ? 'akar-icons:pause' : 'akar-icons:play'} />}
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
