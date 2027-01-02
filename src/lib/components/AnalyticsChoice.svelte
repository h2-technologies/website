<script lang="ts">
	import { onMount } from 'svelte';

	// `unavailable` covers a content blocker that stopped `/analytics.js`, in which case
	// nothing was measured. The server cannot know any of this, so it renders `pending`.
	let status = $state<'pending' | 'unavailable' | 'on' | 'off' | 'gpc'>('pending');
	let saved = $state(true);

	const messages = {
		pending:
			'Analytics depends on JavaScript. If JavaScript is turned off, analytics does not run and there is nothing to opt out of.',
		unavailable: 'Analytics did not load in this browser, so your visit is not being measured.',
		on: 'Analytics is on in this browser.',
		off: 'Analytics is off in this browser.',
		gpc: 'Analytics is off because your browser sends a Global Privacy Control signal.'
	};

	const refresh = () => (status = window.h2Analytics?.status() ?? 'unavailable');

	onMount(() => {
		// `/analytics.js` is deferred and may still be on its way when this page hydrates.
		if (window.h2Analytics || document.readyState === 'complete') {
			refresh();
			return;
		}
		window.addEventListener('load', refresh, { once: true });
		return () => window.removeEventListener('load', refresh);
	});

	function toggle() {
		saved = (status === 'on' ? window.h2Analytics?.optOut() : window.h2Analytics?.optIn()) ?? true;
		refresh();
	}
</script>

<div class="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-6">
	<p class="mt-0! font-semibold text-slate-900" role="status">
		{messages[status]}
		{#if !saved}
			Your browser blocks saved settings, so this choice lasts only until you reload the page.
		{/if}
	</p>
	{#if status === 'on' || status === 'off'}
		<button
			type="button"
			onclick={toggle}
			class="mt-4 inline-flex min-h-11 cursor-pointer items-center justify-center rounded-lg bg-orange-700 px-5 py-2 text-sm font-semibold text-white transition hover:bg-orange-800"
		>
			{status === 'on' ? 'Turn analytics off' : 'Turn analytics on'}
		</button>
	{/if}
</div>
