import { Text, HStack, Heading, Link, Container } from '@chakra-ui/react';
import { FaGithub } from 'react-icons/fa6';
import { LuExternalLink } from 'react-icons/lu';

export function About() {
	return (
		<>
			<Container fontSize='xl' ml='0' px='0' maxW='70ch'>
				<Heading as='h2' size='2xl' mb='4'>
					Why this app?
				</Heading>
				<Text mb='4'>
					Hi, I'm Guillaume. I created this app because while playing on backing tracks from Youtube, I was
					tired of searching on Google for an image of the neck with the scale of the track I was playing
					over.
				</Text>
				<Text mb='4'>
					This app allows you to get the notes on the neck in a couple of clicks. It helped me save time and
					play more. I hope it can help other fellow guitarists as well. Have fun playing scales!
				</Text>
				<Text mb='4' fontWeight='bold'>
					Latest Update: the metronome has been rebuilt and now stays on time on phones too. Your settings are
					remembered between visits, and the app works offline once installed. When you install the PWA, your
					screen won't lock as long as the app is open, so you can play without interruption!
				</Text>
				<HStack my='8'>
					<FaGithub size='30' aria-hidden />
					<Link
						href='https://github.com/Poukame/Jam-Your-Neck'
						target='_blank'
						rel='noopener noreferrer'
						textDecoration='underline'
					>
						Code on GitHub <LuExternalLink aria-hidden style={{ display: 'inline', margin: '0 2px' }} />
					</Link>
				</HStack>
				<Heading as='h2' size='2xl' mb='4'>
					Limitations
				</Heading>
				<Text mb='4'>
					If you use the app on your smartphone, use it in landscape mode. The guitar neck can't be wrapped,
					I've done my best to make it useable down to 600px width, which should accommodate most nowadays
					phones.
				</Text>
				<Text mb='4'>
					When searching for a song, you might not always get the result you want. This is due to the API I
					use. Unfortunately, I can't sort the songs by popularity. If you want to find the key of a song,
					please search it directly on GetSongBPM (link below).
				</Text>
				<Heading as='h2' size='2xl' mb='4'>
					Credits
				</Heading>
				This app is fetching the songs' data from{' '}
				<Link
					href='https://getsongbpm.com'
					target='_blank'
					rel='noopener noreferrer'
					textDecoration='underline'
				>
					GetSongBPM.com <LuExternalLink aria-hidden style={{ display: 'inline', margin: '0 2px' }} />
				</Link>{' '}
				API. Thanks to them.
			</Container>
		</>
	);
}
