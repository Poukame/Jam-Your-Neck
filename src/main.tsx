import React from 'react';
import ReactDOM from 'react-dom/client';
import { ChakraProvider } from '@chakra-ui/react';
import App from './App';
import { MetronomeProvider } from './features/metronome/MetronomeProvider';
import { ScaleSettingsProvider } from './features/scale/ScaleSettingsProvider';
import { applyStoredColorMode } from './hooks/useColorMode';
import { system } from './theme';
import '@fontsource/nunito/400.css';
import '@fontsource/nunito/700.css';
import './index.css';

applyStoredColorMode();

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
	<React.StrictMode>
		<ChakraProvider value={system}>
			<ScaleSettingsProvider>
				<MetronomeProvider>
					<App />
				</MetronomeProvider>
			</ScaleSettingsProvider>
		</ChakraProvider>
	</React.StrictMode>,
);
