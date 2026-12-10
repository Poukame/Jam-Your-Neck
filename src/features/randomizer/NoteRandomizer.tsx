import { Button, HStack, RadioGroup, Stack, Text, VStack } from '@chakra-ui/react';
import { NumberSlider } from '../../components/NumberSlider';
import { StartMetronomeButton } from '../metronome/StartMetronomeButton';
import { MAX_NOTES, MIN_NOTES, type NoteSource, useRandomNotes } from './useRandomNotes';

function Choice({ value, label }: { value: string; label: string }) {
	return (
		<RadioGroup.Item value={value}>
			<RadioGroup.ItemHiddenInput />
			<RadioGroup.ItemIndicator />
			<RadioGroup.ItemText>{label}</RadioGroup.ItemText>
		</RadioGroup.Item>
	);
}

export function NoteRandomizer() {
	const randomizer = useRandomNotes();

	return (
		<>
			<NumberSlider
				label='Number of notes'
				value={randomizer.count}
				min={MIN_NOTES}
				max={MAX_NOTES}
				onChange={randomizer.setCount}
			/>
			<RadioGroup.Root
				value={randomizer.source}
				onValueChange={(details) => randomizer.setSource(details.value as NoteSource)}
				colorPalette='blue'
				mt='4'
				aria-label='Notes to draw from'
			>
				<Stack direction='row' gap='6' flexWrap='wrap'>
					<Choice value='all' label='Use all notes' />
					<Choice value='scale' label='Use notes from your generated scale' />
				</Stack>
			</RadioGroup.Root>
			<RadioGroup.Root
				value={randomizer.allowDuplicates ? 'allow' : 'none'}
				onValueChange={(details) => randomizer.setAllowDuplicates(details.value === 'allow')}
				colorPalette='blue'
				mt='4'
				aria-label='Duplicate notes'
			>
				<Stack direction='row' gap='6' flexWrap='wrap'>
					<Choice value='none' label='No duplicate note' />
					<Choice value='allow' label='Allow duplicate notes' />
				</Stack>
			</RadioGroup.Root>
			<Text mt='4'>
				<em>You can click on the random notes to generate new ones</em>
			</Text>
			<VStack mb='4'>
				<StartMetronomeButton />
				<Button
					variant='plain'
					height='auto'
					mt='8'
					aria-label={`Random notes: ${randomizer.notes.join(', ')}. Click to draw new ones`}
					onClick={randomizer.redraw}
				>
					<HStack
						justifyContent='center'
						gap='4'
						flexWrap='wrap'
						maxWidth='16ch'
						fontSize={{ base: '2xl', md: '3xl', lg: '5xl' }}
						fontWeight='700'
					>
						{randomizer.notes.map((note, index) => (
							<span key={index}>{note}</span>
						))}
					</HStack>
				</Button>
			</VStack>
		</>
	);
}
