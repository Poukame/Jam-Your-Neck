import { NumberSlider } from '../../components/NumberSlider';
import { useMetronome } from './metronome';
import { MAX_BPM, MIN_BPM } from './scheduler';
import { StartMetronomeButton } from './StartMetronomeButton';

export function MetronomePanel() {
	const { bpm, setBpm } = useMetronome();

	return (
		<>
			<NumberSlider
				label='Tempo'
				value={bpm}
				min={MIN_BPM}
				max={MAX_BPM}
				unit='BPM'
				inputWidth='130px'
				onChange={setBpm}
			/>
			<StartMetronomeButton />
		</>
	);
}
