export const MIN_BPM = 20;
export const MAX_BPM = 190;
export const DEFAULT_BPM = 90;
export const BEATS_PER_MEASURE = 4;

export interface SchedulerState {
	/** Audio clock time (seconds) of the next beat to schedule */
	nextBeatTime: number;
	/** Position of the next beat in the measure (0 = first, accented beat) */
	beatInMeasure: number;
}

export interface Beat {
	time: number;
	accent: boolean;
}

export function clampBpm(bpm: number): number {
	return Math.min(MAX_BPM, Math.max(MIN_BPM, Math.round(bpm)));
}

/**
 * Returns the beats to schedule before `horizon` (audio clock time) and the state to resume from.
 * Called a few times per second: the audio clock plays the beats at the exact time,
 * even when the browser timers that call this function are late.
 */
export function scheduleBeats(
	state: SchedulerState,
	horizon: number,
	bpm: number,
	beatsPerMeasure = BEATS_PER_MEASURE,
): { beats: Beat[]; state: SchedulerState } {
	const secondsPerBeat = 60 / clampBpm(bpm);
	const beats: Beat[] = [];
	let { nextBeatTime, beatInMeasure } = state;

	while (nextBeatTime < horizon) {
		beats.push({ time: nextBeatTime, accent: beatInMeasure === 0 });
		nextBeatTime += secondsPerBeat;
		beatInMeasure = (beatInMeasure + 1) % beatsPerMeasure;
	}

	return { beats, state: { nextBeatTime, beatInMeasure } };
}
