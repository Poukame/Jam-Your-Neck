import { useCallback, useEffect, useState } from 'react';

function tabFromHash<T extends string>(tabs: readonly T[], fallback: T): T {
	const hash = decodeURIComponent(window.location.hash.slice(1));
	return tabs.includes(hash as T) ? (hash as T) : fallback;
}

/** Keeps the selected tab in the URL hash (#metronome…), so a reload or a shared link opens the same tab */
export function useHashTab<T extends string>(tabs: readonly T[], fallback: T) {
	const [tab, setTab] = useState<T>(() => tabFromHash(tabs, fallback));

	useEffect(() => {
		const onHashChange = () => setTab(tabFromHash(tabs, fallback));
		window.addEventListener('hashchange', onHashChange);
		return () => window.removeEventListener('hashchange', onHashChange);
	}, [tabs, fallback]);

	const selectTab = useCallback(
		(next: T) => {
			setTab(next);
			const url = next === fallback ? window.location.pathname + window.location.search : `#${next}`;
			window.history.replaceState(null, '', url);
		},
		[fallback],
	);

	return [tab, selectTab] as const;
}
