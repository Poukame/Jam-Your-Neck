import { Text, Flex, Spacer, Switch, useColorMode, Button, Tooltip } from '@chakra-ui/react';
import { MdLightMode, MdModeNight } from 'react-icons/md';
import { Icon } from '@iconify/react';
import { useInstallPrompt } from '../hooks/useInstallPrompt';

export default function Header() {
	const { colorMode, toggleColorMode } = useColorMode();
	const { canInstall, promptInstall } = useInstallPrompt();

	return (
		<Flex alignItems='center' p='4'>
			<Icon icon='fluent-emoji-flat:guitar' width='50' height='50' />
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
				{colorMode === 'dark' ? <MdLightMode size='1.5em' /> : <MdModeNight size='1.5em' />}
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
