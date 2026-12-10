import { describe, expect, it } from 'vitest';
import { clampBpm, scheduleBeats } from './scheduler';

describe('scheduleBeats', () => {
	it('schedules the beats due before the horizon, accenting the first beat of each measure', () => {
		const { beats, state } = scheduleBeats({ nextBeatTime: 0, beatInMeasure: 0 }, 2.1, 120);
		expect(beats).toEqual([
			{ time: 0, accent: true },
			{ time: 0.5, accent: false },
			{ time: 1, accent: false },
			{ time: 1.5, accent: false },
			{ time: 2, accent: true },
		]);
		expect(state).toEqual({ nextBeatTime: 2.5, beatInMeasure: 1 });
	});

	it('schedules nothing when the next beat is beyond the horizon', () => {
		const start = { nextBeatTime: 3, beatInMeasure: 2 };
		expect(scheduleBeats(start, 2.9, 120)).toEqual({ beats: [], state: start });
	});

	it('keeps counting across calls and applies a new tempo from the next beat', () => {
		const first = scheduleBeats({ nextBeatTime: 0, beatInMeasure: 0 }, 1.1, 60);
		expect(first.beats.map((b) => b.time)).toEqual([0, 1]);
		const second = scheduleBeats(first.state, 3.1, 120);
		expect(second.beats).toEqual([
			{ time: 2, accent: false },
			{ time: 2.5, accent: false },
			{ time: 3, accent: true },
		]);
	});
});

describe('clampBpm', () => {
	it('keeps the tempo between 20 and 190 BPM', () => {
		expect(clampBpm(5)).toBe(20);
		expect(clampBpm(250)).toBe(190);
		expect(clampBpm(90.4)).toBe(90);
	});
});
