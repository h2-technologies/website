/**
 * Microsoft Bookings page for the sales mailbox. Declared outside `site` only so that
 * `bookingEmbedSrc` below can be built from it without repeating the mailbox address.
 */
const bookingHref = 'https://outlook.office.com/book/Sales1@h2technologiesllc.com/';

export const site = {
	name: 'H2 Technologies LLC',
	shortName: 'H2 Technologies',
	url: 'https://h2technologiesllc.com',
	/**
	 * Kept at or under 155 characters: Google truncates around there, and this string is
	 * also the `Organization` and home page `WebPage` description, so an ellipsis here
	 * would show up in more than one place.
	 */
	description:
		'Ohio technology consulting for secure software, business websites, enterprise networks, cybersecurity, Google Workspace, Fortinet, IPv6, and BGP.',
	logo: '/squareLogo.png',
	/** 1200x630, the size link previews are drawn at. `socialImageSize` must match the file. */
	socialImage: '/social-card.jpg',
	socialImageSize: { width: 1200, height: 630 },
	socialImageAlt:
		'H2 Technologies LLC: secure software, networks, and IT for growing businesses, based in Ashland, Ohio',
	contactHref:
		'https://client-portal.app.intuit.com/contact-form?accountId=249325971&formId=287439',
	/**
	 * Microsoft Bookings page for the sales mailbox. This is the self-service path: a
	 * visitor picks a slot and Bookings writes the meeting straight onto the calendar,
	 * with no one triaging a message first. It sits alongside `contactHref` rather than
	 * replacing it, because a booking page only serves people who already know they want
	 * to talk — scoping questions still need the longer hosted form.
	 */
	bookingHref,
	/**
	 * The same page as `bookingHref` with the query parameter Microsoft ships in its own
	 * embed snippet, which lets the framed page run its MSAL sign-in flow so a visitor
	 * already signed in to Microsoft 365 gets their details prefilled. It is only
	 * meaningful inside the iframe, so links elsewhere use the bare `bookingHref`.
	 * Derived rather than typed out twice so the two cannot drift to different mailboxes.
	 */
	bookingEmbedSrc: `${bookingHref}?ismsaljsauthenabled`,
	/** The blog runs on its own subdomain, so it is linked by full URL and is not a route here. */
	blogUrl: 'https://blog.h2technologiesllc.com',
	securityEmail: 'noc@h2technologiesllc.com',
	/** Published for privacy and accessibility requests, so it must be a monitored mailbox. */
	privacyEmail: 'noc@h2technologiesllc.com',
	/** Sales mailbox used by the promotional banner's primary call to action. */
	salesEmail: 'sales@h2technologiesllc.com',
	/**
	 * Geographic areas only. `areaServed` is emitted on `Organization` and on every
	 * `Service`, where it answers "where does this reach", so an audience descriptor like
	 * "remote and hybrid teams" does not belong here — that idea lives in `industries` and
	 * in the visible copy. Schema.org accepts free text, which is why the wrong kind of
	 * value parses cleanly and still says something untrue about coverage.
	 */
	areaServed: ['Ohio', 'United States'],
	foundingDate: '2023'
};

/**
 * Last date the marketing pages, service pages, and location pages were revised, published as
 * `<lastmod>` in sitemap.xml. Google ignores a sitemap's `lastmod` when it disagrees with the
 * page it describes, so bump this in the same commit that changes that copy — and leave it
 * alone for changes that do not alter what a visitor reads. Resource articles carry their own
 * `updatedAt` and do not use this value.
 */
export const contentRevisedAt = '2027-01-02';

/**
 * Effective date shown on /privacy, /accessibility, and /terms, and their `<lastmod>`. Change it
 * only when the text of one of those pages changes.
 */
export const legalEffectiveAt = '2027-01-02';

/**
 * Name, address, and phone details published on the site and in structured data.
 *
 * Every value here must match the Google Business Profile and any external
 * directory listing character for character; inconsistent NAP data is the most
 * common cause of weak local search results. Values left empty are omitted from
 * both the rendered page and the schema graph rather than guessed, so filling in
 * `streetAddress`, `postalCode`, and `telephone` is the highest-value manual
 * follow-up on this file.
 */
export const nap = {
	legalName: 'H2 Technologies LLC',
	streetAddress: '1293 Co Rd 1475',
	addressLocality: 'Ashland',
	addressRegion: 'OH',
	addressRegionName: 'Ohio',
	postalCode: '44805',
	addressCountry: 'US',
	/** Formatted exactly as the Google Business Profile displays it. */
	telephone: '(567) 261-0762',
	email: '',
	/** Public map link (Google Business Profile short link or place URL). */
	mapUrl: 'https://maps.app.goo.gl/XumBtwa8QLSb35RAA',
	/**
	 * Sunday is absent rather than listed as closed, which is how schema.org reads an
	 * omitted day. These mirror the Google Business Profile hours; changing them here
	 * without changing them there reintroduces exactly the inconsistency this file exists
	 * to prevent.
	 */
	openingHours: [
		{
			days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
			opens: '08:00',
			closes: '22:00'
		},
		{ days: ['Saturday'], opens: '09:00', closes: '14:00' }
	] as { days: string[]; opens: string; closes: string }[]
};

/**
 * Typical total project spend, emitted as `LocalBusiness.priceRange`. It is a planning
 * figure, not a quote, and the same range is stated in the pricing FAQ so the markup
 * matches something a visitor can actually read on the site.
 */
export const priceRange = '$4,000-$50,000';

/**
 * Profiles that unambiguously identify H2 Technologies, emitted as
 * `Organization.sameAs`. Add the Google Business Profile, LinkedIn company page,
 * and GitHub organization URLs here once confirmed. Unverified URLs are worse
 * than none, because a wrong `sameAs` splits the entity Google builds.
 */
export const organizationProfiles: string[] = [
	'https://www.linkedin.com/company/h2technologiesllc',
	'https://www.facebook.com/H2Tech'
];

/**
 * The named operator behind the technical work. Search engines weigh
 * author-level expertise for technical content, and the AS17290 routing policy
 * published at /routing is registered to this person, so the site states the
 * relationship explicitly instead of attributing everything to the company.
 */
export const founder = {
	name: 'Austin Hadley',
	jobTitle: 'Founder and Chief Executive Officer',
	shortBio:
		'Austin Hadley founded H2 Technologies in 2023 and leads its software, network, and security engagements. He operates AS17290 and publishes its routing policy publicly.',
	knowsAbout: [
		'Border Gateway Protocol',
		'IPv6 deployment',
		'DNS architecture',
		'Network segmentation and firewall policy',
		'Custom software development',
		'Cloud infrastructure and disaster recovery planning'
	],
	/** Verified profiles for the person, emitted as `Person.sameAs`. */
	profiles: [
		'https://www.linkedin.com/in/austin-hadley-835407196',
		'https://github.com/ahadley1124'
	] as string[]
};

/** Public autonomous system operated by H2 Technologies. */
export const network = {
	asn: 'AS17290',
	asnNumber: 17290,
	asSet: 'AS-17290:AS-AUSTIN-HADLEY',
	registrant: 'Austin Hadley',
	policyPath: '/routing',
	policyPdf: '/bgp-routing-policy.pdf',
	references: [
		{ label: 'AS17290 on bgp.tools', href: 'https://bgp.tools/as/17290' },
		{ label: 'AS17290 on RIPEstat', href: 'https://stat.ripe.net/AS17290' },
		{ label: 'AS17290 on PeeringDB', href: 'https://www.peeringdb.com/net/37388' }
	]
};

/** Postal address fragment for schema.org, with unknown fields omitted. */
export function postalAddressSchema() {
	return {
		'@type': 'PostalAddress',
		...(nap.streetAddress ? { streetAddress: nap.streetAddress } : {}),
		addressLocality: nap.addressLocality,
		addressRegion: nap.addressRegion,
		...(nap.postalCode ? { postalCode: nap.postalCode } : {}),
		addressCountry: nap.addressCountry
	};
}

export const footerServices = [
	{ title: 'Custom Software Development', slug: 'custom-software-development' },
	{ title: 'Business Website Development', slug: 'business-website-development' },
	{ title: 'Enterprise Network Design', slug: 'enterprise-network-design' },
	{ title: 'BGP Consulting', slug: 'bgp-consulting' },
	{ title: 'IPv6 Consulting', slug: 'ipv6-consulting' },
	{ title: 'Fortinet Firewall Consulting', slug: 'fortinet-firewall-consulting' }
];

export const footerLocations = [
	{ title: 'IT Services in Ashland', slug: 'it-services-ashland-ohio' },
	{ title: 'IT Services in Mansfield', slug: 'it-services-mansfield-ohio' },
	{ title: 'IT Services in Wooster', slug: 'it-services-wooster-ohio' },
	{ title: 'IT Services in Ohio', slug: 'it-services-ohio' },
	{ title: 'Network Consulting in Ohio', slug: 'network-consulting-ohio' },
	{ title: 'Cybersecurity Consulting in Ohio', slug: 'cybersecurity-consulting-ohio' },
	{ title: 'Software Development in Ohio', slug: 'software-development-ohio' },
	{ title: 'Website Development in Ohio', slug: 'website-development-ohio' }
];

/**
 * Vendor programs H2 Technologies belongs to.
 *
 * Each entry is written in the vendor's own terms and at the tier actually held. Partner
 * tiers are checkable claims — a prospect can ask, and a vendor can be asked — so the
 * wording is not rounded up: an authorized partner is not described as a premier or gold
 * one, and the Fortinet entry keeps both its tier and its track.
 *
 * `logo` is optional and set only where the vendor supplies a partner badge and permits
 * its use. Microsoft and Google are stated in text rather than illustrated with a
 * corporate logo the site has no badge for.
 */
export const partnerships = [
	{
		vendor: 'Fortinet',
		credential: 'Engage Advocate Partner',
		track: 'Integrator',
		summary:
			'Firewall policy, segmentation, VPN and remote access, and security stack review on FortiGate.',
		logo: '/partners/fortinet-engage-advocate-partner.png',
		logoAlt: 'Fortinet Engage Advocate Partner badge, Integrator track'
	},
	{
		vendor: 'Microsoft',
		credential: 'Authorized Partner',
		track: '',
		summary: 'Microsoft 365 migration, identity, email flow, and tenant security configuration.',
		logo: '',
		logoAlt: ''
	},
	{
		vendor: 'Google',
		credential: 'Authorized Partner',
		track: '',
		summary:
			'Google Workspace setup, administration, email authentication, and migration planning.',
		logo: '',
		logoAlt: ''
	}
];

export const trustPoints = [
	'Enterprise Network Architecture',
	'Custom Software Development',
	'Google Workspace Administration',
	'Fortinet Security',
	'IPv6 / BGP Consulting',
	'Ohio-Based, Remote-Capable'
];

export const expertise = [
	'Experience with large multi-site network architectures',
	'Public ASN and BGP routing experience',
	'IPv4 and IPv6 infrastructure planning',
	'Secure software and infrastructure design',
	'Business-focused technical consulting'
];

export const industries = [
	'Professional services',
	'Manufacturing and operations',
	'Local service businesses',
	'Remote and hybrid teams',
	'Growing small and midsize businesses',
	'Technical teams needing outside architecture support'
];

export function absoluteUrl(path = '/') {
	return `${site.url}${path.startsWith('/') ? path : `/${path}`}`;
}

export function slugTitle(slug: string) {
	return slug
		.split('-')
		.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
		.join(' ');
}
