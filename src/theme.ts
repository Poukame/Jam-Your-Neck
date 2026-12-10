import { createSystem, defaultConfig, defineConfig } from '@chakra-ui/react';

const config = defineConfig({
	theme: {
		tokens: {
			fonts: {
				body: { value: 'Nunito, sans-serif' },
				heading: { value: 'Nunito, sans-serif' },
			},
		},
	},
});

export const system = createSystem(defaultConfig, config);
