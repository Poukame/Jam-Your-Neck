import { Box, Button, HStack, Text, Wrap } from '@chakra-ui/react';

interface Option<T> {
	value: T;
	label: string;
}

interface SegmentedChoiceProps<T> {
	label: string;
	options: readonly Option<T>[];
	value: T;
	onChange: (value: T) => void;
	/** Let the buttons wrap on several lines (for long lists such as the 12 notes) */
	wrap?: boolean;
}

/** A row of buttons where exactly one is selected */
export function SegmentedChoice<T extends string | number>({
	label,
	options,
	value,
	onChange,
	wrap = false,
}: SegmentedChoiceProps<T>) {
	const buttons = options.map((option) => {
		const isSelected = option.value === value;
		return (
			<Button
				key={option.value}
				colorPalette='blue'
				letterSpacing={wrap ? undefined : 'wider'}
				variant={isSelected ? 'solid' : 'outline'}
				aria-pressed={isSelected}
				onClick={() => onChange(option.value)}
			>
				{option.label}
			</Button>
		);
	});

	return (
		<Box role='group' aria-label={label}>
			<Text fontSize='xl' my='4' fontWeight='700'>
				{label}:
			</Text>
			{wrap ? <Wrap>{buttons}</Wrap> : <HStack>{buttons}</HStack>}
		</Box>
	);
}
