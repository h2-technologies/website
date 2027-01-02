import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { describe, it } from 'node:test';

describe('dependency audit exception', () => {
	// `package.json` ignores GHSA-3r8g-jcqq-3p5j because it is reachable only through
	// SvelteKit remote functions. This is what keeps that reason true.
	it('ignores only the remote-functions advisory, and only while there are none', async () => {
		const manifest = JSON.parse(
			await readFile(new URL('../package.json', import.meta.url), 'utf8')
		);
		assert.deepEqual(manifest.pnpm.auditConfig, { ignoreGhsas: ['GHSA-3r8g-jcqq-3p5j'] });

		const sources = await readdir(new URL('../src', import.meta.url), { recursive: true });
		assert.deepEqual(
			sources.filter((path) => /\.remote\.[jt]s$/.test(path)),
			[],
			'upgrade @sveltejs/kit to 3.1.1 or later before adding remote functions'
		);
		const config = await readFile(new URL('../svelte.config.js', import.meta.url), 'utf8');
		assert.doesNotMatch(config, /remoteFunctions/);
	});
});
