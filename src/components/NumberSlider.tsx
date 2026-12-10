import { Flex, NumberInput, Slider, Text } from '@chakra-ui/react';
import { useState } from 'react';

interface NumberSliderProps {
	label: string;
	value: number;
	min: number;
	max: number;
	onChange: (value: number) => void;
	/** Shown after the number input, e.g. "BPM" */
	unit?: string;
}

/** A number input and a slider bound to the same value */
export function NumberSlider({ label, value, min, max, onChange, unit }: NumberSliderProps) {
	// Text being typed, which may be an incomplete number ("1" on the way to "120")
	const [draft, setDraft] = useState<string | null>(null);
	const isValid = (n: number) => Number.isInteger(n) && n >= min && n <= max;

	return (
		<Flex alignItems='center' gap='8'>
			<Flex alignItems='center' gap='2'>
				<NumberInput.Root
					maxW='100px'
					min={min}
					max={max}
					value={draft ?? String(value)}
					onValueChange={(details) => {
						setDraft(details.value);
						if (isValid(details.valueAsNumber)) onChange(details.valueAsNumber);
					}}
					onFocusChange={(details) => {
						if (!details.focused) setDraft(null);
					}}
				>
					<NumberInput.Control />
					<NumberInput.Input aria-label={label} />
				</NumberInput.Root>
				{unit && <Text fontWeight='700'>{unit}</Text>}
			</Flex>
			<Slider.Root
				flex='1'
				colorPalette='blue'
				min={min}
				max={max}
				value={[value]}
				onValueChange={(details) => onChange(details.value[0])}
				aria-label={[label]}
			>
				<Slider.Control>
					<Slider.Track>
						<Slider.Range />
					</Slider.Track>
					<Slider.Thumb
						index={0}
						boxSize='32px'
						fontSize='sm'
						display='flex'
						alignItems='center'
						justifyContent='center'
					>
						<Slider.HiddenInput />
						{value}
					</Slider.Thumb>
				</Slider.Control>
			</Slider.Root>
		</Flex>
	);
}
