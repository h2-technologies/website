<script lang="ts">
	import LegalPage from '$lib/components/LegalPage.svelte';
	import { nap, site } from '$lib/site';

	const sections = [
		{ id: 'scope', title: 'What these terms cover' },
		{ id: 'information', title: 'Information, not advice' },
		{ id: 'use', title: 'Acceptable use' },
		{ id: 'content', title: 'Content and trademarks' },
		{ id: 'third-parties', title: 'Third-party services' },
		{ id: 'liability', title: 'Disclaimers and liability' },
		{ id: 'law', title: 'Governing law' },
		{ id: 'contact', title: 'Changes and contact' }
	];
</script>

<LegalPage
	path="/terms"
	name="Terms of Use"
	description="The terms for using the H2 Technologies LLC website: informational content, acceptable use, trademarks, third-party services, liability, and Ohio law."
	intro="These terms apply when you use h2technologiesllc.com. By using the site, you agree to them. If you do not agree, please do not use it."
	{sections}
>
	<h2 id="scope">What these terms cover</h2>
	<p>
		These terms cover the website only. Consulting, software, equipment, and support are governed by
		the written agreement you sign with us, and that agreement controls if the two conflict. Booking
		a meeting or sending an enquiry does not create a client relationship or oblige either of us to
		go ahead.
	</p>

	<h2 id="information">Information, not advice</h2>
	<p>
		Our guides and answers are general information. They cannot account for your systems or your
		obligations, so get advice for your situation before relying on them. Price ranges and timelines
		on this site are planning figures, not offers or quotes.
	</p>

	<h2 id="use">Acceptable use</h2>
	<p>
		Do not break the law using this site, disrupt it, try to gain unauthorized access to it, or
		misrepresent who you are. To report a security problem, email
		<a href={`mailto:${site.securityEmail}`}>{site.securityEmail}</a>.
	</p>

	<h2 id="content">Content and trademarks</h2>
	<p>
		Unless stated otherwise, the content of this site belongs to {nap.legalName} or its licensors. You
		may link to it, quote short passages with credit, and keep copies for your own use. Other product
		names, logos, and trademarks belong to their owners.
	</p>

	<h2 id="third-parties">Third-party services</h2>
	<p>
		This site links to and embeds services run by others, including Microsoft and Intuit. Their own
		terms apply and we are not responsible for them. Our <a href="/privacy">privacy policy</a> explains
		what information is involved.
	</p>

	<h2 id="liability">Disclaimers and liability</h2>
	<p>
		This site is provided “as is” and “as available”, without warranties of any kind, express or
		implied, to the extent the law allows. To the same extent, {nap.legalName} is not liable for indirect,
		incidental, or consequential losses arising from use of this website. Nothing here limits liability
		that cannot legally be limited, or any right you have under a signed agreement with us.
	</p>

	<h2 id="law">Governing law</h2>
	<p>
		Ohio law governs these terms, without regard to conflict-of-law rules. Any mandatory consumer
		protections where you live still apply.
	</p>

	<h2 id="contact">Changes and contact</h2>
	<p>
		We may update these terms by posting a new version here with a new effective date. Questions can
		go to <a href={`mailto:${site.privacyEmail}`}>{site.privacyEmail}</a> or through our
		<a href="/contact">contact page</a>.
	</p>
</LegalPage>
