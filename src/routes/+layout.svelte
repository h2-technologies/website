<script lang="ts">
	import { page } from '$app/state';
	import { onMount } from 'svelte';
	import '../app.css';
	import ContactDetails from '$lib/components/ContactDetails.svelte';
	import PromoBanner from '$lib/components/PromoBanner.svelte';
	import { footerLocations, footerServices, site } from '$lib/site';
	import { provideSiteTools } from '$lib/webmcp';
	import type { LayoutProps } from './$types';

	let { children, data }: LayoutProps = $props();

	const primaryLinks = [
		{ name: 'Services', href: '/services' },
		{ name: 'Service Areas', href: '/locations' },
		{ name: 'Resources', href: '/resources' },
		{ name: 'Blog', href: site.blogUrl },
		{ name: 'About', href: '/about' }
	];
	const legalLinks = [
		{ name: 'Privacy Policy', href: '/privacy' },
		{ name: 'Privacy Choices', href: '/privacy#analytics-choices' },
		{ name: 'Terms of Use', href: '/terms' },
		{ name: 'Accessibility', href: '/accessibility' },
		{ name: 'Site Map', href: '/sitemap' }
	];
	// `page` is the link's own page; `true` marks the section a deeper page sits in.
	const currentState = (href: string) =>
		page.url.pathname === href
			? 'page'
			: page.url.pathname.startsWith(`${href}/`)
				? 'true'
				: undefined;

	// WebMCP tools are offered from the layout so every page carries them, and on mount
	// rather than during render because `navigator.modelContext` only exists in a browser.
	// A user agent without WebMCP gets nothing and notices nothing.
	onMount(() => provideSiteTools());
</script>

<svelte:head>
	<script defer src="/analytics.js?v=2"></script>
</svelte:head>

<div class="min-h-screen bg-white text-slate-900">
	<a
		href="#main-content"
		class="sr-only z-50 rounded-lg bg-slate-950 px-4 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
	>
		Skip to content
	</a>

	<!-- After the skip link so it stays the first keyboard stop, and above the sticky header so
	     the offer scrolls away instead of permanently occupying the viewport. -->
	<PromoBanner show={data.showPromoBanner} />

	<header class="z-40 border-b border-slate-200 bg-white/95 backdrop-blur lg:sticky lg:top-0">
		<nav
			aria-label="Primary navigation"
			class="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-4 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12"
		>
			<a href="/" class="inline-flex items-center">
				<img
					src="/wideLogo.png"
					class="h-12 w-auto"
					width="320"
					height="80"
					alt="H2 Technologies LLC"
				/>
			</a>
			<div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold text-slate-700">
				<!-- `min-h-11` keeps every primary nav link at a 44px touch height, matching the
				     adjacent call to action; the text itself is only 20px tall. -->
				{#each primaryLinks as link}
					<a
						class="inline-flex min-h-11 items-center px-2 hover:text-orange-700 aria-[current]:text-orange-700"
						href={link.href}
						aria-current={currentState(link.href)}>{link.name}</a
					>
				{/each}
				<a
					href="/contact"
					class="inline-flex min-h-11 items-center justify-center rounded-lg bg-orange-700 px-4 py-2 font-semibold text-white shadow-sm transition hover:bg-orange-800"
				>
					Talk to an Engineer
				</a>
			</div>
		</nav>
	</header>

	<main id="main-content" tabindex="-1">
		{@render children()}
	</main>

	<footer class="bg-slate-950 px-6 py-12 text-left text-slate-300 sm:px-8 lg:px-12">
		<div class="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
			<div>
				<img
					src="/wideLogo.png"
					class="h-12 w-auto rounded bg-white p-1"
					width="320"
					height="80"
					alt="H2 Technologies LLC"
					loading="lazy"
					decoding="async"
				/>
				<p class="mt-4 max-w-sm text-sm leading-7">
					Ohio-based, remote-capable technology consulting for secure software, enterprise networks,
					cybersecurity, productivity platforms, and practical business IT support.
				</p>
				<div class="mt-5 max-w-sm">
					<ContactDetails />
				</div>
				<p class="mt-4 text-sm">
					&copy; {new Date().getFullYear()} H2 Technologies LLC. All rights reserved.
				</p>
			</div>
			<div>
				<h2 class="text-sm font-semibold uppercase tracking-[0.22em] text-orange-300">Services</h2>
				<div class="mt-4 grid gap-2 text-sm">
					{#each footerServices as service}
						<a
							class="inline-flex min-h-8 items-center py-1.5 hover:text-white"
							href={`/services/${service.slug}`}>{service.title}</a
						>
					{/each}
					<a
						class="inline-flex min-h-8 items-center py-1.5 font-semibold text-white hover:text-orange-200"
						href="/services">View all services</a
					>
				</div>
			</div>
			<div>
				<h2 class="text-sm font-semibold uppercase tracking-[0.22em] text-orange-300">Ohio</h2>
				<div class="mt-4 grid gap-2 text-sm">
					{#each footerLocations as location}
						<a
							class="inline-flex min-h-8 items-center py-1.5 hover:text-white"
							href={`/locations/${location.slug}`}>{location.title}</a
						>
					{/each}
					<a
						class="inline-flex min-h-8 items-center py-1.5 font-semibold text-white hover:text-orange-200"
						href="/locations">All service areas</a
					>
				</div>
			</div>
			<div>
				<h2 class="text-sm font-semibold uppercase tracking-[0.22em] text-orange-300">Company</h2>
				<div class="mt-4 grid gap-2 text-sm">
					<a class="inline-flex min-h-8 items-center py-1.5 hover:text-white" href="/contact"
						>Request a Technology Assessment</a
					>
					<a
						class="inline-flex min-h-8 items-center py-1.5 hover:text-white"
						href={site.bookingHref}>Schedule a Free Consultation</a
					>
					<a class="inline-flex min-h-8 items-center py-1.5 hover:text-white" href="/about"
						>About H2 Technologies</a
					>
					<a class="inline-flex min-h-8 items-center py-1.5 hover:text-white" href="/faq"
						>Frequently Asked Questions</a
					>
					<a class="inline-flex min-h-8 items-center py-1.5 hover:text-white" href="/resources"
						>Technical Guides</a
					>
					<a class="inline-flex min-h-8 items-center py-1.5 hover:text-white" href={site.blogUrl}
						>Blog</a
					>
					<a class="inline-flex min-h-8 items-center py-1.5 hover:text-white" href="/routing"
						>AS17290 BGP Routing Policy</a
					>
				</div>
			</div>
		</div>
		<nav
			aria-label="Legal and site information"
			class="mx-auto mt-10 flex max-w-7xl flex-wrap gap-x-6 gap-y-1 border-t border-white/10 pt-6 text-sm"
		>
			{#each legalLinks as link}
				<a class="inline-flex min-h-8 items-center py-1.5 hover:text-white" href={link.href}
					>{link.name}</a
				>
			{/each}
		</nav>
	</footer>
</div>
