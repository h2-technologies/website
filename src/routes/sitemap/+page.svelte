<script lang="ts">
	import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import { locations } from '$lib/locations';
	import { posts } from '$lib/posts';
	import { services } from '$lib/services';
	import { absoluteUrl, network, site } from '$lib/site';

	const path = '/sitemap';
	// The collections are the same arrays that define the routes, so a page added to one of
	// them is listed here the same day.
	const groups = [
		{
			title: 'Services',
			links: [
				{ name: 'All services', href: '/services' },
				...services.map((item) => ({ name: item.title, href: `/services/${item.slug}` }))
			]
		},
		{
			title: 'Service areas',
			links: [
				{ name: 'All service areas', href: '/locations' },
				...locations.map((item) => ({ name: item.title, href: `/locations/${item.slug}` }))
			]
		},
		{
			title: 'Guides',
			links: [
				{ name: 'All guides', href: '/resources' },
				...posts.map((item) => ({ name: item.title, href: `/resources/${item.slug}` })),
				{ name: 'Blog', href: site.blogUrl }
			]
		},
		{
			title: 'Company',
			links: [
				{ name: 'Home', href: '/' },
				{ name: 'About', href: '/about' },
				{ name: 'Contact and booking', href: '/contact' },
				{ name: 'Frequently asked questions', href: '/faq' },
				{ name: `${network.asn} routing policy`, href: network.policyPath },
				{ name: 'Privacy policy', href: '/privacy' },
				{ name: 'Accessibility statement', href: '/accessibility' },
				{ name: 'Terms of use', href: '/terms' }
			]
		}
	];
	const breadcrumbSchema = {
		'@type': 'BreadcrumbList',
		itemListElement: [
			{ '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
			{ '@type': 'ListItem', position: 2, name: 'Site map', item: absoluteUrl(path) }
		]
	};
</script>

<Seo
	title="Site Map: All Pages | H2 Technologies LLC"
	description="Every page on the H2 Technologies website in one list: services, Ohio service areas, technology guides, company information, and policies."
	{path}
	schema={[breadcrumbSchema]}
/>

<section class="bg-slate-950 px-6 py-16 text-white sm:px-8 lg:px-12">
	<div class="mx-auto max-w-7xl">
		<Breadcrumbs
			items={[
				{ name: 'Home', href: '/' },
				{ name: 'Site map', href: path }
			]}
		/>
		<h1 class="text-4xl font-semibold tracking-tight sm:text-5xl">Site map</h1>
		<p class="mt-6 text-lg leading-8 text-slate-300">Every page on this website, in one list.</p>
	</div>
</section>

<section class="bg-white px-6 py-16 text-slate-900 sm:px-8 lg:px-12">
	<div class="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
		{#each groups as group}
			<div>
				<h2 class="text-2xl font-semibold tracking-tight">{group.title}</h2>
				<ul class="mt-4 space-y-1">
					{#each group.links as link}
						<li>
							<a
								class="inline-flex min-h-8 items-center py-1 font-medium text-orange-700 hover:text-orange-800 hover:underline"
								href={link.href}>{link.name}</a
							>
						</li>
					{/each}
				</ul>
			</div>
		{/each}
	</div>
</section>
