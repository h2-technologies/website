<script lang="ts">
	export let items: { name: string; href: string }[] = [];
	/** `dark` sits on the slate page headers, `light` on white ones. */
	export let tone: 'dark' | 'light' = 'dark';

	$: linkClass =
		tone === 'dark'
			? 'font-medium text-orange-300 hover:text-orange-200'
			: 'font-medium text-orange-700 hover:text-orange-800';
</script>

<nav
	aria-label="Breadcrumb"
	class={`mb-6 text-sm ${tone === 'dark' ? 'text-slate-300' : 'text-slate-600'}`}
>
	<ol class="flex flex-wrap items-center gap-2">
		{#each items as item, index}
			<li>
				{#if index < items.length - 1}
					<a class={linkClass} href={item.href}>{item.name}</a>
					<span class="ml-2" aria-hidden="true">/</span>
				{:else}
					<span aria-current="page">{item.name}</span>
				{/if}
			</li>
		{/each}
	</ol>
</nav>
