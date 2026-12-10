import { useEffect } from 'react';

/**
 * Keeps the screen awake while the app is open, so it doesn't lock while playing.
 * The browser releases the lock when the page is hidden: it is requested again when the page is visible.
 */
export function useWakeLock() {
	useEffect(() => {
		if (!('wakeLock' in navigator)) return;

		let sentinel: WakeLockSentinel | null = null;
		let cancelled = false;

		async function request() {
			if (document.visibilityState !== 'visible') return;
			try {
				const lock = await navigator.wakeLock.request('screen');
				if (cancelled) {
					await lock.release();
				} else {
					sentinel = lock;
				}
			} catch {
				// Refused by the browser (battery saver, unsupported context…): nothing else to do.
			}
		}

		function handleVisibilityChange() {
			if (document.visibilityState === 'visible' && (sentinel === null || sentinel.released)) {
				void request();
			}
		}

		void request();
		document.addEventListener('visibilitychange', handleVisibilityChange);

		return () => {
			cancelled = true;
			document.removeEventListener('visibilitychange', handleVisibilityChange);
			void sentinel?.release();
		};
	}, []);
}
