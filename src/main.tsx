import React from 'react';
import ReactDOM from 'react-dom/client';
import { ChakraProvider, ColorModeScript } from '@chakra-ui/react';
import App from './App';
import { MetronomeProvider } from './features/metronome/MetronomeProvider';
import { ScaleSettingsProvider } from './features/scale/ScaleSettingsProvider';
import theme from './theme';
import '@fontsource/nunito/400.css';
import '@fontsource/nunito/700.css';
import './index.css';

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
	<React.StrictMode>
		<ChakraProvider theme={theme}>
			<ColorModeScript initialColorMode={theme.config.initialColorMode} />
			<ScaleSettingsProvider>
				<MetronomeProvider>
					<App />
				</MetronomeProvider>
			</ScaleSettingsProvider>
		</ChakraProvider>
	</React.StrictMode>,
);
