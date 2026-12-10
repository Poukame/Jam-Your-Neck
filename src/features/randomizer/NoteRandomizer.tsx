import { Button, Radio, RadioGroup, Stack, Text, VStack, HStack } from '@chakra-ui/react';
import { NumberSlider } from '../../components/NumberSlider';
import { StartMetronomeButton } from '../metronome/StartMetronomeButton';
import { MAX_NOTES, MIN_NOTES, type NoteSource, useRandomNotes } from './useRandomNotes';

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
			<RadioGroup
				onChange={(value) => randomizer.setSource(value as NoteSource)}
				value={randomizer.source}
				mt='4'
			>
				<Stack direction='row'>
					<Radio value='all'>Use all notes</Radio>
					<Radio value='scale'>Use notes from your generated scale</Radio>
				</Stack>
			</RadioGroup>
			<RadioGroup
				onChange={(value) => randomizer.setAllowDuplicates(value === 'allow')}
				value={randomizer.allowDuplicates ? 'allow' : 'none'}
				mt='4'
			>
				<Stack direction='row'>
					<Radio value='none'>No duplicate note</Radio>
					<Radio value='allow'>Allow duplicate notes</Radio>
				</Stack>
			</RadioGroup>
			<Text mt='4'>
				<em>You can click on the random notes to generate new ones</em>
			</Text>
			<VStack mb='-10'>
				<StartMetronomeButton />
				<Button
					variant='unstyled'
					height='auto'
					mt='8'
					aria-label='Draw new random notes'
					onClick={randomizer.redraw}
				>
					<HStack
						justifyContent='center'
						gap='4'
						flexWrap='wrap'
						maxWidth='16ch'
						fontSize={{ base: '2xl', md: '3xl', lg: '5xl' }}
						fontWeight='700'
						aria-live='polite'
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
