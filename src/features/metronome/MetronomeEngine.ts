import accentClickUrl from '../../assets/media/click2.mp3';
import clickUrl from '../../assets/media/click1.mp3';
import { DEFAULT_BPM, scheduleBeats, type SchedulerState } from './scheduler';

const TICK_MS = 25;
/** How far ahead beats are scheduled on the audio clock (seconds) */
const LOOKAHEAD = 0.1;
/** Browsers slow timers down to ~1/s in background tabs: schedule further ahead so no beat is missed */
const BACKGROUND_LOOKAHEAD = 1.5;
const CLICK_DURATION = 0.1;

interface Sounds {
	accent: AudioBuffer;
	click: AudioBuffer;
}

async function loadSound(context: AudioContext, url: string): Promise<AudioBuffer> {
	const response = await fetch(url);
	return context.decodeAudioData(await response.arrayBuffer());
}

/**
 * Plays the metronome with the Web Audio API: clicks are scheduled ahead of time on the audio clock,
 * so they stay on time even when timers are delayed (busy page, mobile, background tab).
 */
export class MetronomeEngine {
	private context: AudioContext | null = null;
	private sounds: Promise<Sounds> | null = null;
	private timer: number | undefined;
	private running = false;
	private bpm = DEFAULT_BPM;
	private state: SchedulerState = { nextBeatTime: 0, beatInMeasure: 0 };

	/** Takes effect from the next beat */
	setBpm(bpm: number) {
		this.bpm = bpm;
	}

	/** Must be called from a user gesture (click): browsers only allow audio to start that way */
	async start() {
		if (this.running) return;
		this.running = true;

		this.context ??= new AudioContext();
		const context = this.context;
		void context.resume();
		this.sounds ??= Promise.all([loadSound(context, accentClickUrl), loadSound(context, clickUrl)]).then(
			([accent, click]) => ({ accent, click }),
		);

		let sounds: Sounds;
		try {
			sounds = await this.sounds;
		} catch (error) {
			this.sounds = null;
			this.running = false;
			throw error;
		}
		// Stopped while the sounds were loading
		if (!this.running || this.context !== context) return;

		this.state = { nextBeatTime: context.currentTime + 0.05, beatInMeasure: 0 };
		this.tick(context, sounds);
		this.timer = window.setInterval(() => this.tick(context, sounds), TICK_MS);
	}

	stop() {
		this.running = false;
		window.clearInterval(this.timer);
		this.timer = undefined;
	}

	/** Releases the audio device. The engine can still be started again afterwards. */
	dispose() {
		this.stop();
		void this.context?.close();
		this.context = null;
		this.sounds = null;
	}

	private tick(context: AudioContext, sounds: Sounds) {
		const lookahead = document.hidden ? BACKGROUND_LOOKAHEAD : LOOKAHEAD;
		const { beats, state } = scheduleBeats(this.state, context.currentTime + lookahead, this.bpm);
		this.state = state;

		for (const beat of beats) {
			const source = context.createBufferSource();
			source.buffer = beat.accent ? sounds.accent : sounds.click;
			source.connect(context.destination);
			source.start(beat.time);
			source.stop(beat.time + CLICK_DURATION);
		}
	}
}
