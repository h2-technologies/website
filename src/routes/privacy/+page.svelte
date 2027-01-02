<script lang="ts">
	import AnalyticsChoice from '$lib/components/AnalyticsChoice.svelte';
	import LegalPage from '$lib/components/LegalPage.svelte';
	import { nap, site } from '$lib/site';

	const sections = [
		{ id: 'information', title: 'Information we receive' },
		{ id: 'analytics-choices', title: 'Your analytics choice' },
		{ id: 'cookies', title: 'Cookies and browser storage' },
		{ id: 'use', title: 'How we use information' },
		{ id: 'sharing', title: 'Who else handles it' },
		{ id: 'retention', title: 'Retention and security' },
		{ id: 'rights', title: 'Your rights and requests' },
		{ id: 'children', title: 'Children' },
		{ id: 'changes', title: 'Changes and contact' }
	];
</script>

<LegalPage
	path="/privacy"
	name="Privacy Policy"
	description="What H2 Technologies LLC collects on this website, which services handle it, how to turn analytics off, and how to ask about your personal information."
	intro="This policy covers h2technologiesllc.com. In short: you can read the whole site without giving us your details, we use Google Analytics to count visits and you can turn it off below, and we do not sell personal information or use it for advertising."
	{sections}
>
	<h2 id="information">Information we receive</h2>
	<ul>
		<li>
			<strong>What you send us.</strong> If you book a meeting, fill in the hosted contact form, call,
			or email, we receive what you provide, such as your name, email address, phone number, company,
			and the details of your request.
		</li>
		<li>
			<strong>Usage information.</strong> Google Analytics records pages viewed, how you arrived, approximate
			location, and browser and device type, using an identifier stored in a cookie. It also records when
			someone clicks a booking, contact form, phone, or email link, but not what they then send us.
		</li>
		<li>
			<strong>Technical information.</strong> Your IP address, browser details, and the address of the
			page requested are processed to deliver the site and protect it from abuse.
		</li>
	</ul>
	<p>
		Please do not send passwords, payment card numbers, or health information through the contact
		form or the booking page.
	</p>

	<h2 id="analytics-choices">Your analytics choice</h2>
	<p>
		Analytics runs unless you turn it off. Turning it off stops measurement in this browser and
		deletes the analytics cookies this site set. The choice is stored in your browser, so repeat it
		in any other browser you use, or if you clear your browsing data.
	</p>
	<AnalyticsChoice />
	<p>
		If your browser sends a
		<a href="https://globalprivacycontrol.org/">Global Privacy Control</a> signal, analytics stays off
		automatically. We do not respond separately to the older “Do Not Track” setting, which has no agreed
		standard.
	</p>
	<p>
		For visitors Google locates in the European Economic Area, the United Kingdom, or Switzerland,
		we tell Google Analytics not to use cookies. Google still receives limited cookieless
		measurement unless you turn analytics off.
	</p>

	<h2 id="cookies">Cookies and browser storage</h2>
	<ul>
		<li>
			<strong>_ga</strong> and <strong>_ga_*</strong>: set by Google Analytics to tell visits apart.
			They last up to two years.
		</li>
		<li>
			<strong>h2_analytics</strong>: a browser storage entry, not a cookie. It exists only if you
			turn analytics off, and remembers that choice.
		</li>
		<li>
			<strong>h2_promo_*</strong>: remembers that you closed a promotional banner. It is set only
			when you close one, and expires when the offer does.
		</li>
		<li>
			<strong>Third-party cookies</strong>: Cloudflare may set security cookies. The Microsoft
			Bookings calendar on our <a href="/contact">contact page</a> loads from Microsoft, which may set
			its own.
		</li>
	</ul>

	<h2 id="use">How we use information</h2>
	<p>
		We use it to answer you, schedule meetings, prepare estimates, deliver services you ask for,
		understand which pages are useful, keep the site secure, and meet legal obligations. Where the
		law requires a legal basis, we rely on taking steps you requested before a contract, our
		legitimate interest in running and securing this site, your consent where it is required, and
		legal obligation.
	</p>

	<h2 id="sharing">Who else handles it</h2>
	<p>
		We do not sell personal information, and we do not share it for targeted advertising. These
		services process information when you use the related part of the site:
	</p>
	<ul>
		<li>
			<strong>Google Analytics</strong> for visit measurement, with advertising features turned off
			in this site's code. See
			<a href="https://policies.google.com/privacy">Google's privacy policy</a>.
		</li>
		<li>
			<strong>Cloudflare</strong> for delivery and security. See
			<a href="https://www.cloudflare.com/privacypolicy/">Cloudflare's privacy policy</a>.
		</li>
		<li>
			<strong>Microsoft Bookings</strong> for scheduling. See
			<a href="https://privacy.microsoft.com/privacystatement">Microsoft's privacy statement</a>.
		</li>
		<li>
			<strong>Intuit</strong> for the hosted contact form. See
			<a href="https://www.intuit.com/privacy/statement/">Intuit's privacy statement</a>.
		</li>
	</ul>
	<p>
		We may also disclose information when the law requires it, to protect people or systems from
		harm, or as part of a sale or reorganization of the business. These providers may process
		information in the United States and other countries.
	</p>

	<h2 id="retention">Retention and security</h2>
	<p>
		We keep enquiries and booking details for as long as needed to respond, to manage any resulting
		work, and to meet legal, tax, and accounting requirements. The site is served over encrypted
		connections and access to enquiries is limited to people who need it. No system is perfectly
		secure, so we cannot guarantee absolute security.
	</p>

	<h2 id="rights">Your rights and requests</h2>
	<p>
		Depending on where you live, you may have the right to ask for a copy of your personal
		information, have it corrected or deleted, object to or limit its use, withdraw consent, or
		complain to a regulator. Anyone may ask, whatever their location. Email
		<a href={`mailto:${site.privacyEmail}?subject=Privacy%20request`}>{site.privacyEmail}</a>
		with “Privacy request” in the subject. We may need to confirm your identity first, and we will not
		treat you differently for asking.
	</p>

	<h2 id="children">Children</h2>
	<p>
		This is a business website. It is not directed to children under 13, and we do not knowingly
		collect their personal information.
	</p>

	<h2 id="changes">Changes and contact</h2>
	<p>
		If this policy changes, we will post the new version here with a new effective date. Our
		<a href={site.blogUrl}>blog</a> and the other sites we link to run on separate systems and may handle
		information differently.
	</p>
	<p>
		{nap.legalName}, {nap.streetAddress}, {nap.addressLocality}, {nap.addressRegion}
		{nap.postalCode}. Email <a href={`mailto:${site.privacyEmail}`}>{site.privacyEmail}</a> or call
		<a href={`tel:${nap.telephone.replace(/[^+\d]/g, '')}`}>{nap.telephone}</a>.
	</p>
</LegalPage>
