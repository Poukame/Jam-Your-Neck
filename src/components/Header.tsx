import { Button, Flex, Image, Spacer, Switch, Text, Tooltip, useColorMode } from '@chakra-ui/react';
import { LuMoon, LuSun } from 'react-icons/lu';
import { useInstallPrompt } from '../hooks/useInstallPrompt';

export function Header() {
	const { colorMode, toggleColorMode } = useColorMode();
	const { canInstall, promptInstall } = useInstallPrompt();

	return (
		<Flex alignItems='center' p='4'>
			<Image src='/pwa-192x192.png' alt='' boxSize='50px' />
			<Text fontSize={{ base: 'xl', md: '2xl', lg: '3xl' }} fontWeight='700' ml='4'>
				Jam Your Neck
			</Text>
			<Spacer />
			<Flex alignItems='center' gap='4' mt='0'>
				{canInstall && (
					<Tooltip
						hasArrow
						label={`This will install this app on your computer or phone and it will behave just like a regular app in its own window.
					You can also click on your browser's menu and click on "Install Jam Your Neck"`}
						bg='blue.400'
					>
						<Button
							mr='8'
							onClick={() => void promptInstall()}
							sx={{ '@media (max-width: 600px)': { display: 'none' } }}
						>
							Install App
						</Button>
					</Tooltip>
				)}
				{colorMode === 'dark' ? <LuSun size='1.5em' aria-hidden /> : <LuMoon size='1.5em' aria-hidden />}
				<Switch
					aria-label='Click this toggle to switch between light and dark mode'
					size='lg'
					id='theme-switch'
					colorScheme='orange'
					isChecked={colorMode === 'dark'}
					onChange={toggleColorMode}
				/>
			</Flex>
		</Flex>
	);
}
