import {
	AGENT_SKILLS_INDEX_PATH,
	AI_CATALOG_PATH,
	API_CATALOG_PATH,
	AUTH_PATH,
	OPENAPI_PATH
} from '$lib/agent-discovery';
import { locations } from '$lib/locations';
import { posts } from '$lib/posts';
import { services } from '$lib/services';
import { absoluteUrl, founder, nap, network, site } from '$lib/site';

export const prerender = false;

/**
 * `/llms.txt`, per the proposal at https://llmstxt.org: an H1 naming the site, a
 * blockquote summarising it, free-form context, then H2 sections of link lists.
 *
 * This is additive, not a substitute for anything. Google states plainly that no
 * AI-specific file is needed to appear in AI Overviews or AI Mode, so nothing here
 * is load-bearing for Google; the pages, their HTML, and their structured data
 * remain the only thing that matters there. The file is worth serving anyway
 * because it costs one generated route and gives an assistant that *does* fetch it
 * a correct map of the site instead of a guess assembled from navigation chrome.
 *
 * Every entry is derived from the same arrays that define the routes, exactly like
 * `sitemap.xml`, so this file cannot advertise a URL that 404s or drift as pages
 * are added. It links to the same pages a person is served and summarises them in
 * their own words — it is not a place to put text that visitors cannot see.
 *
 * It is also where the markdown representation is advertised. Content negotiation is
 * invisible by design — a client that never sends `Accept: text/markdown` has no way to
 * learn that it would have worked — and this file is the one an assistant fetches first.
 * Every page states the same thing in a `Link: <...>; rel="alternate"; type="text/markdown"`
 * header, for a client that reads response heads rather than fetching this file; the two
 * are different audiences, not a duplicate. The `Machine-readable` section at the end
 * follows from that: an assistant that only ever reads prose should still leave knowing
 * the structured documents exist.
 */
const link = (path: string, name: string, note: string) =>
	`- [${name}](${absoluteUrl(path)}): ${note}`;

// The first sentence of the page's own intro, so the note is the page's own claim
// rather than a second description written to be read only by machines.
const firstSentence = (text: string) => {
	const match = text.match(/^.*?[.!?](?=\s|$)/);
	return (match ? match[0] : text).trim();
};

const body = `# ${site.name}

> ${site.description}

${site.name} is an Ohio technology consultancy founded in ${site.foundingDate} by ${founder.name}, ${founder.jobTitle}. It works with businesses in ${nap.addressLocality}, ${nap.addressRegionName} and remotely across the United States. It operates the public autonomous system ${network.asn} and publishes that routing policy at ${absoluteUrl(network.policyPath)}.

Areas served: ${site.areaServed.join('; ')}.

Every page listed below is also published as markdown at the same URL. Request it with \`Accept: text/markdown\` and the response is the page's own text without the HTML layout, served as \`text/markdown\` with an \`x-markdown-tokens\` estimate of its length. Browsers, and anything that does not ask, keep getting HTML.

## Services

${services.map((s) => link(`/services/${s.slug}`, s.title, firstSentence(s.intro))).join('\n')}

## Service areas

${locations.map((l) => link(`/locations/${l.slug}`, l.title, firstSentence(l.intro))).join('\n')}

## Guides

${posts.map((p) => link(`/resources/${p.slug}`, p.title, firstSentence(p.summary))).join('\n')}

## Company

${link('/about', 'About', `${founder.name} and how ${site.shortName} scopes technical work.`)}
${link('/faq', 'Frequently asked questions', 'Pricing model, contracts, remote versus onsite work, and routing engagements.')}
${link('/routing', `${network.asn} routing policy`, 'RPKI, IRR, and LOA validation rules, and peering and transit onboarding requirements.')}
${link('/contact', 'Contact', 'Request a technology assessment.')}
${link('/privacy', 'Privacy policy', 'What is collected, who handles it, and how to turn analytics off.')}
${link('/accessibility', 'Accessibility statement', 'WCAG goal, known limitations, and how to get help.')}
${link('/terms', 'Terms of use', 'The terms that apply to using the website.')}

## Machine-readable

${link(OPENAPI_PATH, 'OpenAPI description', 'Every public GET endpoint, the media types each answers with, and the slugs each collection route accepts.')}
${link(API_CATALOG_PATH, 'API catalog', 'RFC 9727 link set naming this API and where its description, documentation, metadata, and status live.')}
${link(AI_CATALOG_PATH, 'Capability manifest', 'Agentic Resource Discovery entries for each resource above, with the questions each one answers.')}
${link(AGENT_SKILLS_INDEX_PATH, 'Agent skills', `Skills for reading this site, preparing an ${network.asn} peering request, and scoping an engagement.`)}
${link(AUTH_PATH, 'Authentication policy', 'How agents authenticate here: they do not. Everything above is public and read-only.')}
`;

export function GET() {
	return new Response(body, {
		headers: {
			'cache-control': 'public, max-age=3600',
			'content-type': 'text/plain; charset=utf-8'
		}
	});
}
