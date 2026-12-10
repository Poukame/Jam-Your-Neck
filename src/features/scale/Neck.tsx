import { Circle, Grid, GridItem, HStack, Text } from '@chakra-ui/react';
import { FRET_COUNT, neckPitchClasses, noteName, type Notation, type PitchClass } from '../../lib/music/theory';
import { useScaleSettings } from './scaleSettings';

const NECK = neckPitchClasses();
const FRETS = Array.from({ length: FRET_COUNT }, (_, fret) => fret);
const DOT_MARKERS = [3, 5, 7, 9, 12, 15, 18, 21];

const noteCircleProps = {
	color: 'white',
	size: { base: '1rem', md: '1.4rem', lg: '1.8rem' },
	fontSize: { base: '0.6rem', md: '0.8rem', lg: '1rem' },
	p: { base: '1', md: '2', lg: '4' },
	textAlign: 'center',
	borderRadius: 'full',
	position: 'relative',
	top: { base: '-0.5rem', md: '-0.7rem', lg: '-0.9rem' },
	mx: 'auto',
} as const;

export function Neck() {
	const { scaleType, tone, scale } = useScaleSettings();
	const scaleName = `${scale.rootName} ${tone.toLowerCase()} ${scaleType.toLowerCase()}`;

	return (
		<>
			<Grid
				templateColumns={`repeat(${FRET_COUNT}, minmax(10px, 100px))`}
				columnGap='0'
				mx='auto'
				role='img'
				aria-label={`Guitar neck showing the ${scaleName} scale: ${scale.noteNames.join(', ')}`}
			>
				<FretNumbers />
				{NECK.map((string, stringIndex) => (
					<GuitarString
						key={stringIndex}
						frets={string}
						isTop={stringIndex === 0}
						isBottom={stringIndex === NECK.length - 1}
					/>
				))}
				<FretDots />
			</Grid>
			<HStack mt='-10' gap='8' fontSize={{ base: 'xl', md: '2xl', lg: '3xl' }} fontWeight='700'>
				<Text>
					{scaleType} of {scale.rootName}
					{tone === 'Minor' ? 'm' : ' '}
				</Text>
				<Text color='gray.500'>Intervals: {scale.intervals}</Text>
			</HStack>
		</>
	);
}

function GuitarString({ frets, isTop, isBottom }: { frets: PitchClass[]; isTop: boolean; isBottom: boolean }) {
	const { root, notation, showAllNotes, showRootMarker, scale } = useScaleSettings();

	return frets.map((pitchClass, fret) => {
		const isOpenString = fret === 0;
		const isVisible = isOpenString || showAllNotes || scale.pitchClasses.includes(pitchClass);
		const isRoot = showRootMarker && pitchClass === root;

		return (
			<GridItem
				key={fret}
				w='100%'
				h={{ base: '7', md: '9', lg: '10' }}
				border='1px solid gray'
				justifyContent='center'
				css={isBottom ? { borderBottom: 'none', borderRight: 'none', borderLeft: 'none' } : undefined}
			>
				{isVisible && (
					<Circle {...noteCircleProps} bgColor={isOpenString ? 'gray.600' : isRoot ? 'red.600' : 'blue.600'}>
						{label(pitchClass, notation, isOpenString && isTop)}
					</Circle>
				)}
			</GridItem>
		);
	});
}

/** The open high e string is written in lowercase to tell it apart from the low E string */
function label(pitchClass: PitchClass, notation: Notation, lowercase: boolean) {
	const name = noteName(pitchClass, notation);
	return lowercase ? name.toLowerCase() : name;
}

function FretNumbers() {
	return FRETS.map((fret) => (
		<GridItem
			key={`number-${fret}`}
			w='100%'
			h={{ base: '7', md: '9', lg: '10' }}
			fontSize={{ base: '0.8rem', md: '1rem', lg: '1.1rem' }}
			borderBottom='1px solid gray'
			justifyContent='center'
		>
			<Text position='relative' top='-5px' mx='auto' textAlign='center' color='gray.500'>
				{fret !== 0 ? fret : ''}
			</Text>
		</GridItem>
	));
}

function FretDots() {
	return FRETS.map((fret) => (
		<GridItem key={`dot-${fret}`} w='100%' h='10' justifyContent='center'>
			<Text
				fontSize={{ base: 'xl', md: '2xl', lg: '3xl' }}
				position='relative'
				top='-30px'
				mx='auto'
				textAlign='center'
			>
				{DOT_MARKERS.includes(fret) && (fret === 12 ? '• •' : '•')}
			</Text>
		</GridItem>
	));
}
