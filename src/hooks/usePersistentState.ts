import { useEffect, useState } from 'react';

const PREFIX = 'jam-your-neck:';

function read<T>(key: string, fallback: T, isValid: (value: unknown) => value is T): T {
	try {
		const stored = localStorage.getItem(PREFIX + key);
		if (stored === null) return fallback;
		const value: unknown = JSON.parse(stored);
		return isValid(value) ? value : fallback;
	} catch {
		return fallback;
	}
}

/**
 * useState that is saved in localStorage, so settings survive a reload.
 * Stored values that fail `isValid` (old format, manual edits…) are ignored.
 */
export function usePersistentState<T>(key: string, fallback: T, isValid: (value: unknown) => value is T) {
	const [value, setValue] = useState<T>(() => read(key, fallback, isValid));

	useEffect(() => {
		try {
			localStorage.setItem(PREFIX + key, JSON.stringify(value));
		} catch {
			// Storage full or disabled (private browsing): the setting just won't be remembered.
		}
	}, [key, value]);

	return [value, setValue] as const;
}

/** Validator for a value that must be one of a fixed list */
export function oneOf<T>(options: readonly T[]) {
	return (value: unknown): value is T => options.includes(value as T);
}

export function isBoolean(value: unknown): value is boolean {
	return typeof value === 'boolean';
}

export function isIntegerBetween(min: number, max: number) {
	return (value: unknown): value is number =>
		Number.isInteger(value) && (value as number) >= min && (value as number) <= max;
}
