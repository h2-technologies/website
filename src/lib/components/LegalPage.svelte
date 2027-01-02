<script lang="ts">
	import type { Snippet } from 'svelte';
	import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import { absoluteUrl, legalEffectiveAt, site } from '$lib/site';

	type Props = {
		path: string;
		name: string;
		description: string;
		intro: string;
		sections: { id: string; title: string }[];
		children: Snippet;
	};
	let { path, name, description, intro, sections, children }: Props = $props();

	const schema = $derived([
		{
			'@type': 'WebPage',
			'@id': `${absoluteUrl(path)}#webpage`,
			url: absoluteUrl(path),
			name,
			description,
			dateModified: legalEffectiveAt,
			isPartOf: { '@id': `${site.url}/#website` },
			publisher: { '@id': `${site.url}/#organization` }
		},
		{
			'@type': 'BreadcrumbList',
			itemListElement: [
				{ '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
				{ '@type': 'ListItem', position: 2, name, item: absoluteUrl(path) }
			]
		}
	]);
	const effectiveDate = new Intl.DateTimeFormat('en-US', {
		dateStyle: 'long',
		timeZone: 'UTC'
	}).format(new Date(`${legalEffectiveAt}T00:00:00Z`));
</script>

<Seo title={`${name} | H2 Technologies LLC`} {description} {path} {schema} />

<section class="bg-slate-950 px-6 py-16 text-white sm:px-8 lg:px-12">
	<div class="mx-auto max-w-4xl">
		<Breadcrumbs
			items={[
				{ name: 'Home', href: '/' },
				{ name, href: path }
			]}
		/>
		<h1 class="text-4xl font-semibold tracking-tight sm:text-5xl">{name}</h1>
		<p class="mt-6 text-lg leading-8 text-slate-300">{intro}</p>
		<p class="mt-5 text-sm text-slate-400">
			Effective <time datetime={legalEffectiveAt}>{effectiveDate}</time>
		</p>
	</div>
</section>

<section class="bg-white px-6 py-16 text-slate-900 sm:px-8 lg:px-12">
	<div class="mx-auto max-w-4xl">
		<nav aria-label="On this page" class="rounded-2xl border border-slate-200 bg-slate-50 p-6">
			<p class="font-semibold">On this page</p>
			<ul class="mt-3 grid gap-x-6 gap-y-1 sm:grid-cols-2">
				{#each sections as section}
					<li>
						<a
							class="inline-flex min-h-8 items-center font-medium text-orange-800 underline decoration-orange-300 underline-offset-4 hover:text-orange-950"
							href={`#${section.id}`}>{section.title}</a
						>
					</li>
				{/each}
			</ul>
		</nav>
		<div
			class="text-lg leading-8 text-slate-700 [&_h2]:mt-12 [&_h2]:scroll-mt-28 [&_h2]:text-3xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-slate-950 [&_li]:list-disc [&_li]:pl-1 [&_li]:marker:text-orange-700 [&_p]:mt-5 [&_p_a]:font-semibold [&_p_a]:text-orange-700 [&_p_a]:underline [&_p_a]:underline-offset-4 [&_li_a]:font-semibold [&_li_a]:text-orange-700 [&_li_a]:underline [&_li_a]:underline-offset-4 [&_ul]:mt-5 [&_ul]:space-y-3 [&_ul]:pl-6"
		>
			{@render children()}
		</div>
	</div>
</section>
