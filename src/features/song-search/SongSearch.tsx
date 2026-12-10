import React, { useEffect, useRef, useState } from 'react';
import {
	SimpleGrid,
	Box,
	Image,
	Input,
	InputGroup,
	InputLeftElement,
	InputRightElement,
	Button,
	Spinner,
	Text,
	Link,
	Flex,
} from '@chakra-ui/react';
import { LuExternalLink, LuPlus, LuSearch, LuUser } from 'react-icons/lu';
import type { SongDetail, SongSearchResult } from '../../../netlify/lib/getsongbpm';

// The GetSongBPM API key stays on the server: these Netlify Functions call the API on our behalf.
const SEARCH_URL = '/.netlify/functions/song-search';
const DETAIL_URL = '/.netlify/functions/song-detail';

type SearchState =
	| { status: 'idle' }
	| { status: 'loading' }
	| { status: 'error' }
	| { status: 'success'; results: SongSearchResult[] };

type DetailState =
	{ status: 'idle' } | { status: 'loading' } | { status: 'error' } | { status: 'success'; song: SongDetail };

async function getJson<T>(url: string, signal: AbortSignal): Promise<T> {
	const res = await fetch(url, { signal });
	if (!res.ok) throw new Error(`Request failed: ${res.status}`);
	return (await res.json()) as T;
}

function isAbort(error: unknown) {
	return error instanceof DOMException && error.name === 'AbortError';
}

export function SongSearch() {
	const [searchQuery, setSearchQuery] = useState('');
	const [search, setSearch] = useState<SearchState>({ status: 'idle' });
	const [detail, setDetail] = useState<DetailState>({ status: 'idle' });

	// Only the latest request counts: a new search or click cancels the previous one.
	const searchRequest = useRef<AbortController | null>(null);
	const detailRequest = useRef<AbortController | null>(null);

	useEffect(
		() => () => {
			searchRequest.current?.abort();
			detailRequest.current?.abort();
		},
		[],
	);

	async function handleSubmit(event: React.SyntheticEvent) {
		event.preventDefault();
		const query = searchQuery.trim();
		if (query === '') return;

		searchRequest.current?.abort();
		detailRequest.current?.abort();
		const controller = new AbortController();
		searchRequest.current = controller;

		setDetail({ status: 'idle' });
		setSearch({ status: 'loading' });
		try {
			const { results } = await getJson<{ results: SongSearchResult[] }>(
				`${SEARCH_URL}?q=${encodeURIComponent(query)}`,
				controller.signal,
			);
			setSearch({ status: 'success', results });
		} catch (error) {
			if (!isAbort(error)) setSearch({ status: 'error' });
		}
	}

	async function handleSelectSong(id: string) {
		detailRequest.current?.abort();
		const controller = new AbortController();
		detailRequest.current = controller;

		setDetail({ status: 'loading' });
		try {
			const { song } = await getJson<{ song: SongDetail }>(
				`${DETAIL_URL}?id=${encodeURIComponent(id)}`,
				controller.signal,
			);
			setDetail({ status: 'success', song });
		} catch (error) {
			if (!isAbort(error)) setDetail({ status: 'error' });
		}
	}

	const isError = search.status === 'error' || detail.status === 'error';

	return (
		<>
			<form onSubmit={handleSubmit}>
				<InputGroup mb='4'>
					<InputLeftElement
						bottom='0'
						pointerEvents='none'
						height='100%'
						children={<LuSearch size='24' aria-hidden />}
					/>
					<Input
						value={searchQuery}
						onChange={(event) => setSearchQuery(event.target.value)}
						placeholder='Type a song name here'
						size='lg'
						type='text'
						maxLength={100}
						required
					/>
					<InputRightElement
						bottom='0'
						width='fit-content'
						height='100%'
						children={
							<Button type='submit' isDisabled={searchQuery.trim() === ''}>
								Search
							</Button>
						}
					/>
				</InputGroup>
			</form>

			{isError && (
				<Text p='4' my='4' borderRadius='8' bgColor='red' fontSize='xl'>
					Sorry 😕, an error occured while connecting to the database. Please try again.
				</Text>
			)}

			{detail.status === 'success' && <SongKey song={detail.song} />}

			{search.status === 'success' && search.results.length === 0 && (
				<Text fontSize='xl'>No song found. Try another spelling or add the artist's name.</Text>
			)}

			<SimpleGrid columns={3} spacing='4'>
				{search.status === 'loading' && (
					<Spinner thickness='4px' speed='0.65s' emptyColor='gray.200' color='blue.500' size='xl' />
				)}
				{search.status === 'success' &&
					search.results.map((song) => (
						<SongCard key={song.id} song={song} onSelect={() => void handleSelectSong(song.id)} />
					))}
			</SimpleGrid>
		</>
	);
}

function SongCard({ song, onSelect }: { song: SongSearchResult; onSelect: () => void }) {
	return (
		<Box
			as='button'
			type='button'
			textAlign='left'
			cursor='pointer'
			borderRadius='8'
			border='2px solid'
			borderColor='orange.200'
			overflow='hidden'
			onClick={onSelect}
		>
			<Flex
				alignItems='center'
				gap='4'
				justifyContent='center'
				flexWrap={{ base: 'wrap', md: 'wrap', lg: 'nowrap' }}
			>
				{song.artistImage ? (
					<Image src={song.artistImage} alt='Artist Cover' boxSize='80px' />
				) : (
					<Box as={LuUser} boxSize='80px' p='3' color='gray.400' aria-hidden flexShrink={0} />
				)}
				<Box mr='auto' p='2'>
					<b>Artist:</b> {song.artist}
					<br />
					<b>Title:</b> {song.title}
				</Box>
				<Box as={LuPlus} mr='4' display={{ base: 'none', md: 'none', lg: 'block' }} aria-hidden />
			</Flex>
		</Box>
	);
}

function SongKey({ song }: { song: SongDetail }) {
	const keyFound = song.key !== null && song.key !== 'm';
	const youtubeQuery = encodeURIComponent(`${song.artist} ${song.title}`);

	return (
		<Text p='4' my='4' borderRadius='8' bgColor='orange.400' fontSize='xl'>
			{keyFound
				? `'${song.title}' by ${song.artist} is played in the key of ${song.key}${song.tempo ? ` at ${song.tempo} BPM` : ''}. `
				: `Sorry, the key of this song hasn't been found. `}
			<Link
				href={`https://www.youtube.com/results?search_query=${youtubeQuery}`}
				isExternal
				textDecoration='underline'
			>
				Listen to it on YouTube <LuExternalLink aria-hidden style={{ display: 'inline', margin: '0 2px' }} />
			</Link>
		</Text>
	);
}
