import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';
import prettier from 'eslint-config-prettier';

export default tseslint.config(
	{ ignores: ['dist', 'dev-dist', 'node_modules'] },
	{
		files: ['**/*.{ts,tsx,mts}'],
		extends: [js.configs.recommended, ...tseslint.configs.recommended, prettier],
		languageOptions: {
			ecmaVersion: 2022,
			globals: { ...globals.browser, ...globals.node },
		},
		plugins: {
			'react-hooks': reactHooks,
			'react-refresh': reactRefresh,
		},
		rules: {
			...reactHooks.configs.recommended.rules,
			'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
			'@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
			// TEMPORARY: these rules flag known issues (any, state mutated during render,
			// effect dependencies). Once they are fixed in the upcoming refactor, switch these rules back to "error".
			'@typescript-eslint/no-explicit-any': 'warn',
			'react-hooks/immutability': 'warn',
			'react-hooks/exhaustive-deps': 'warn',
			'react-hooks/set-state-in-effect': 'warn',
		},
	},
);
