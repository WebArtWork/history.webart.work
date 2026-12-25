import { Rank } from '@wawjs/edu-practice';

/** A learner starts at 1000; questions are rated 1200, 1500 and 1800 by level. */
export const RANKS: Rank[] = [
	{ name: 'Beginner', nameUa: 'Новачок', from: 0 },
	{ name: 'Chronicler', nameUa: 'Літописець', from: 1100 },
	{ name: 'Scribe', nameUa: 'Писар', from: 1250 },
	{ name: 'Archivist', nameUa: 'Архівіст', from: 1450 },
	{ name: 'Researcher', nameUa: 'Дослідник', from: 1650 },
	{ name: 'Historian', nameUa: 'Історик', from: 1850 },
];
