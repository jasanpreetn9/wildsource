import { describe, expect, it } from 'vitest';
import { embedUrl } from './embed';
import type { Stream } from './types';

const ID = 'J7ZrIDvqlic';
const stream = (sourceUrl: string): Stream => ({ source: 'youtube', sourceUrl }) as Stream;

describe('embedUrl', () => {
	it.each([
		`https://youtu.be/${ID}`,
		`https://www.youtube.com/watch?v=${ID}`,
		`https://www.youtube.com/live/${ID}`,
		`https://www.youtube.com/embed/${ID}`,
		`https://www.youtube.com/embed/${ID}?si=abc&autoplay=1`
	])('embeds %s', (url) => {
		expect(embedUrl(stream(url))).toBe(`https://www.youtube.com/embed/${ID}`);
	});

	it.each([
		'https://www.youtube.com/watch?v=REPLACE_ME',
		'https://www.youtube.com/embed/short',
		'not a url'
	])('returns null for %s', (url) => {
		expect(embedUrl(stream(url))).toBeNull();
	});
});
