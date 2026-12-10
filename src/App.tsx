import { Alert, Box, Flex, Tabs, Text } from '@chakra-ui/react';
import { lazy, Suspense, type ReactNode } from 'react';
import { LuDices, LuInfo, LuSearch, LuSlidersVertical } from 'react-icons/lu';
import { PiMetronome } from 'react-icons/pi';
import { Header } from './components/Header';
import { MetronomePanel } from './features/metronome/MetronomePanel';
import { NoteRandomizer } from './features/randomizer/NoteRandomizer';
import { Neck } from './features/scale/Neck';
import { ScaleOptions } from './features/scale/ScaleOptions';
import { useHashTab } from './hooks/useHashTab';
import { useWakeLock } from './hooks/useWakeLock';

// Tabs that are not shown on first load are loaded on demand
const SongSearch = lazy(() => import('./features/song-search/SongSearch').then((m) => ({ default: m.SongSearch })));
const About = lazy(() => import('./components/About').then((m) => ({ default: m.About })));

const TABS = ['options', 'randomizer', 'metronome', 'song-key', 'about'] as const;
type TabId = (typeof TABS)[number];

const TAB_DETAILS: Record<TabId, { label: string; icon: ReactNode; content: ReactNode; showsNeck: boolean }> = {
	options: { label: 'Options', icon: <LuSlidersVertical />, content: <ScaleOptions />, showsNeck: true },
	randomizer: { label: 'Note Randomizer', icon: <LuDices />, content: <NoteRandomizer />, showsNeck: true },
	metronome: { label: 'Metronome', icon: <PiMetronome />, content: <MetronomePanel />, showsNeck: true },
	'song-key': { label: 'Find Song Key', icon: <LuSearch />, content: <SongSearch />, showsNeck: false },
	about: { label: 'About', icon: <LuInfo />, content: <About />, showsNeck: false },
};

const SMALL_SCREEN = '@media (max-width: 600px)';
const LARGE_SCREEN = '@media (min-width: 601px)';

function App() {
	useWakeLock();
	const [tab, setTab] = useHashTab(TABS, 'options');

	return (
		<Box as='main' p='4' maxW='97%' mx='auto'>
			<Header />
			<Tabs.Root
				value={tab}
				onValueChange={(details) => setTab(details.value as TabId)}
				variant='enclosed'
				fitted
				lazyMount
				mt='2'
			>
				<Tabs.List gap='4' flexWrap='wrap' bg='transparent' p='0'>
					{TABS.map((id) => (
						<Tabs.Trigger
							key={id}
							value={id}
							minW='fit-content'
							gap='2'
							letterSpacing='wide'
							color='black'
							bg='orange.100'
							_selected={{ bg: 'orange.300', fontWeight: '700', color: 'black' }}
						>
							<Box as='span' aria-hidden fontSize='1.3em'>
								{TAB_DETAILS[id].icon}
							</Box>
							<Text as='span'>{TAB_DETAILS[id].label}</Text>
						</Tabs.Trigger>
					))}
				</Tabs.List>
				{TABS.map((id) => (
					<Tabs.Content key={id} value={id} mb='8' px='4'>
						<Suspense>{TAB_DETAILS[id].content}</Suspense>
					</Tabs.Content>
				))}
			</Tabs.Root>
			{TAB_DETAILS[tab].showsNeck && (
				<Flex direction='column' gap='6' css={{ [SMALL_SCREEN]: { display: 'none' } }}>
					<Neck />
				</Flex>
			)}
			<Alert.Root status='error' css={{ [LARGE_SCREEN]: { display: 'none' } }}>
				<Alert.Indicator animation='pulse' />
				<Alert.Content>
					<Alert.Title>The screen is a bit small!</Alert.Title>
					<Alert.Description>Please use your phone in landscape to view the guitar neck</Alert.Description>
				</Alert.Content>
			</Alert.Root>
		</Box>
	);
}

export default App;
