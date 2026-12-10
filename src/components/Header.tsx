import { Button, Flex, Image, Portal, Spacer, Switch, Text, Tooltip, VisuallyHidden } from '@chakra-ui/react';
import { LuMoon, LuSun } from 'react-icons/lu';
import { useColorMode } from '../hooks/useColorMode';
import { useInstallPrompt } from '../hooks/useInstallPrompt';

const INSTALL_HELP =
	'This will install this app on your computer or phone and it will behave just like a regular app in its own window. You can also click on your browser\'s menu and click on "Install Jam Your Neck"';

export function Header() {
	const { colorMode, toggleColorMode } = useColorMode();
	const { canInstall, promptInstall } = useInstallPrompt();

	return (
		<Flex as='header' alignItems='center' p='4'>
			<Image src='/pwa-192x192.png' alt='' boxSize='50px' />
			<Text as='h1' fontSize={{ base: 'xl', md: '2xl', lg: '3xl' }} fontWeight='700' ml='4'>
				Jam Your Neck
			</Text>
			<Spacer />
			<Flex alignItems='center' gap='4'>
				{canInstall && (
					<Tooltip.Root openDelay={200}>
						<Tooltip.Trigger asChild>
							<Button
								mr='8'
								onClick={() => void promptInstall()}
								css={{ '@media (max-width: 600px)': { display: 'none' } }}
							>
								Install App
							</Button>
						</Tooltip.Trigger>
						<Portal>
							<Tooltip.Positioner>
								<Tooltip.Content maxW='sm' bg='blue.500' color='white'>
									<Tooltip.Arrow>
										<Tooltip.ArrowTip />
									</Tooltip.Arrow>
									{INSTALL_HELP}
								</Tooltip.Content>
							</Tooltip.Positioner>
						</Portal>
					</Tooltip.Root>
				)}
				<Switch.Root
					size='lg'
					colorPalette='orange'
					checked={colorMode === 'dark'}
					onCheckedChange={toggleColorMode}
				>
					<Switch.HiddenInput />
					<Switch.Label fontSize='1.5em' display='flex'>
						{colorMode === 'dark' ? <LuSun aria-hidden /> : <LuMoon aria-hidden />}
						<VisuallyHidden>Dark mode</VisuallyHidden>
					</Switch.Label>
					<Switch.Control />
				</Switch.Root>
			</Flex>
		</Flex>
	);
}
