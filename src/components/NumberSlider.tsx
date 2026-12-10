import {
	Flex,
	NumberDecrementStepper,
	NumberIncrementStepper,
	NumberInput,
	NumberInputField,
	NumberInputStepper,
	Slider,
	SliderFilledTrack,
	SliderThumb,
	SliderTrack,
} from '@chakra-ui/react';

interface NumberSliderProps {
	label: string;
	value: number;
	min: number;
	max: number;
	onChange: (value: number) => void;
	/** Shown after the number in the input, e.g. "BPM" */
	unit?: string;
	inputWidth?: string;
}

/** A number input and a slider bound to the same value */
export function NumberSlider({ label, value, min, max, onChange, unit, inputWidth = '100px' }: NumberSliderProps) {
	const clamp = (n: number) => Math.min(max, Math.max(min, n));

	return (
		<Flex>
			<NumberInput
				maxW={inputWidth}
				mr='2rem'
				min={min}
				max={max}
				value={unit ? `${value} ${unit}` : value}
				// While typing, the field may hold an incomplete number: keep only valid values
				onChange={(_text, number) => {
					if (Number.isFinite(number)) onChange(clamp(Math.round(number)));
				}}
				aria-label={label}
			>
				<NumberInputField />
				<NumberInputStepper>
					<NumberIncrementStepper />
					<NumberDecrementStepper />
				</NumberInputStepper>
			</NumberInput>
			<Slider
				flex='1'
				focusThumbOnChange={false}
				min={min}
				max={max}
				value={value}
				onChange={onChange}
				aria-label={label}
			>
				<SliderTrack>
					<SliderFilledTrack />
				</SliderTrack>
				<SliderThumb fontSize='sm' boxSize='32px'>
					{value}
				</SliderThumb>
			</Slider>
		</Flex>
	);
}
