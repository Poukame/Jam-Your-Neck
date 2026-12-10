import { useCallback, useSyncExternalStore } from 'react';

export type ColorMode = 'light' | 'dark';

// Same key as Chakra UI 2, so returning users keep their choice
const STORAGE_KEY = 'chakra-ui-color-mode';
const listeners = new Set<() => void>();

function readStoredMode(): ColorMode {
	try {
		return localStorage.getItem(STORAGE_KEY) === 'dark' ? 'dark' : 'light';
	} catch {
		return 'light';
	}
}

/** Chakra UI 3 styles dark mode from a "dark" class on an ancestor element */
export function applyColorMode(mode: ColorMode) {
	const root = document.documentElement;
	root.classList.toggle('dark', mode === 'dark');
	root.classList.toggle('light', mode === 'light');
	root.style.colorScheme = mode;
}

/** To call before the first render, so the page never flashes the wrong mode */
export function applyStoredColorMode() {
	applyColorMode(readStoredMode());
}

function currentMode(): ColorMode {
	return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

function subscribe(listener: () => void) {
	listeners.add(listener);
	return () => listeners.delete(listener);
}

export function useColorMode() {
	const colorMode = useSyncExternalStore(subscribe, currentMode);

	const toggleColorMode = useCallback(() => {
		const next: ColorMode = currentMode() === 'dark' ? 'light' : 'dark';
		applyColorMode(next);
		try {
			localStorage.setItem(STORAGE_KEY, next);
		} catch {
			// Not saved: the mode still applies until the page is closed
		}
		listeners.forEach((listener) => listener());
	}, []);

	return { colorMode, toggleColorMode };
}
