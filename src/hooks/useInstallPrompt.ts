import { useCallback, useEffect, useState } from 'react';

// Not part of the TypeScript DOM types yet (Chromium only).
interface BeforeInstallPromptEvent extends Event {
	prompt: () => Promise<void>;
	userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

/**
 * Captures the browser's install prompt so the app can offer its own "Install" button.
 * `canInstall` is false when the browser can't install the app or it is already installed.
 */
export function useInstallPrompt() {
	const [promptEvent, setPromptEvent] = useState<BeforeInstallPromptEvent | null>(null);

	useEffect(() => {
		function handleBeforeInstallPrompt(event: Event) {
			setPromptEvent(event as BeforeInstallPromptEvent);
		}
		function handleInstalled() {
			setPromptEvent(null);
		}

		window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
		window.addEventListener('appinstalled', handleInstalled);
		return () => {
			window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
			window.removeEventListener('appinstalled', handleInstalled);
		};
	}, []);

	const promptInstall = useCallback(async () => {
		if (!promptEvent) return;
		await promptEvent.prompt();
		await promptEvent.userChoice;
		// A prompt event can only be used once.
		setPromptEvent(null);
	}, [promptEvent]);

	return { canInstall: promptEvent !== null, promptInstall };
}
