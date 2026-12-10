import { Button, Flex, HStack } from '@chakra-ui/react';
import { Icon } from '@iconify/react';
import { SegmentedChoice } from '../../components/SegmentedChoice';
import { NOTATIONS, SCALE_TYPES, TONES, allNoteNames } from '../../lib/music/theory';
import { useScaleSettings } from './scaleSettings';

const NOTATION_LABELS = { Sharp: 'Sharp - #', Flat: 'Flat - ♭' };

export function ScaleOptions() {
	const settings = useScaleSettings();
	const rootOptions = allNoteNames(settings.notation).map((name, pitchClass) => ({ value: pitchClass, label: name }));

	return (
		<>
			<SegmentedChoice
				label='Root Note'
				options={rootOptions}
				value={settings.root}
				onChange={settings.setRoot}
				wrap
			/>
			<Flex gap='8' rowGap={{ base: '2', md: '4', lg: '8' }} mb='8' alignItems='flex-end' flexWrap='wrap'>
				<SegmentedChoice
					label='Scale Type'
					options={SCALE_TYPES.map((type) => ({ value: type, label: type }))}
					value={settings.scaleType}
					onChange={settings.setScaleType}
				/>
				<SegmentedChoice
					label='Tone'
					options={TONES.map((tone) => ({ value: tone, label: tone }))}
					value={settings.tone}
					onChange={settings.setTone}
				/>
				<SegmentedChoice
					label='Notation'
					options={NOTATIONS.map((notation) => ({ value: notation, label: NOTATION_LABELS[notation] }))}
					value={settings.notation}
					onChange={settings.setNotation}
				/>
				<HStack>
					<Button
						leftIcon={
							<Icon
								icon={
									settings.showAllNotes ? 'ant-design:eye-invisible-filled' : 'ant-design:eye-filled'
								}
							/>
						}
						colorScheme='blue'
						letterSpacing='wide'
						variant='outline'
						aria-pressed={settings.showAllNotes}
						onClick={settings.toggleShowAllNotes}
					>
						{settings.showAllNotes ? 'Hide' : 'Show'} All Notes
					</Button>
					<Button
						leftIcon={
							settings.showRootMarker ? (
								<Icon icon='ant-design:eye-invisible-filled' />
							) : (
								<Icon icon='ant-design:eye-filled' color='red' />
							)
						}
						colorScheme='blue'
						letterSpacing='wide'
						variant='outline'
						aria-pressed={settings.showRootMarker}
						onClick={settings.toggleRootMarker}
					>
						{settings.showRootMarker ? 'Hide' : 'Show'} Root Marker
					</Button>
				</HStack>
			</Flex>
		</>
	);
}
