<script lang="ts">
	import LegalPage from '$lib/components/LegalPage.svelte';
	import { nap, network, site } from '$lib/site';

	const sections = [
		{ id: 'goal', title: 'Our goal' },
		{ id: 'measures', title: 'What we do' },
		{ id: 'limitations', title: 'Known limitations' },
		{ id: 'help', title: 'Get help or report a problem' }
	];
</script>

<LegalPage
	path="/accessibility"
	name="Accessibility Statement"
	description="How H2 Technologies LLC works toward WCAG 2.2 Level AA on this website, the limitations we know about, and how to report a problem or get help."
	intro="We want everyone to be able to use this website, including people who use a keyboard, a screen reader, magnification, or other assistive technology."
	{sections}
>
	<h2 id="goal">Our goal</h2>
	<p>
		We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at Level AA. This is a goal
		we work toward, not a certification: the site has not had an independent accessibility audit.
	</p>

	<h2 id="measures">What we do</h2>
	<ul>
		<li>Automated accessibility checks run on representative pages before each release.</li>
		<li>Pages have a skip link, visible keyboard focus, and a consistent heading structure.</li>
		<li>Layouts adapt to small screens, and motion is reduced when your device asks for it.</li>
	</ul>
	<p>
		Automated checks find only some problems, so reports from people who use the site matter to us.
	</p>

	<h2 id="limitations">Known limitations</h2>
	<ul>
		<li>
			The booking calendar is provided by Microsoft and the hosted contact form by Intuit. We do not
			control their accessibility. You can call or email instead.
		</li>
		<li>
			The downloadable {network.asn} routing policy is a PDF that may not work well with assistive technology.
			The same policy is available as a <a href={network.policyPath}>web page</a>.
		</li>
	</ul>

	<h2 id="help">Get help or report a problem</h2>
	<p>
		If something does not work for you, or you need information in another format, email
		<a href={`mailto:${site.privacyEmail}?subject=Accessibility`}>{site.privacyEmail}</a> or call
		<a href={`tel:${nap.telephone.replace(/[^+\d]/g, '')}`}>{nap.telephone}</a>. It helps to include
		the page address, what happened, and the browser or assistive technology you were using.
	</p>
</LegalPage>
