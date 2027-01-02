// Google Analytics, loaded only when the visitor has not opted out.
//
// Every page's HTML is cached at the edge and shared, so the choice is read here, in the
// browser, and never on the server. What this file does is described to visitors on
// /privacy; change one and the other has to change with it.
(() => {
	const measurementId = 'G-418QESNPEX';
	const disableFlag = `ga-disable-${measurementId}`;
	const preferenceKey = 'h2_analytics';

	// EEA, United Kingdom, and Switzerland: analytics cookies are not set without consent,
	// and this site has no consent prompt, so there they are simply never set.
	const consentRequiredRegions =
		'AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO GB CH';

	let loaded = false;
	let optedOut = false;
	try {
		optedOut = localStorage.getItem(preferenceKey) === 'off';
	} catch {
		// Storage is blocked. An opt-out then lasts only until the page is reloaded.
	}

	const status = () => {
		if (navigator.globalPrivacyControl === true) return 'gpc';
		return optedOut ? 'off' : 'on';
	};

	function remember(value) {
		try {
			if (value) localStorage.setItem(preferenceKey, value);
			else localStorage.removeItem(preferenceKey);
			return true;
		} catch {
			return false;
		}
	}

	function deleteAnalyticsCookies() {
		const host = location.hostname;
		const domains = ['', `; domain=${host}`, `; domain=.${host.split('.').slice(-2).join('.')}`];
		for (const cookie of document.cookie.split(';')) {
			const name = cookie.split('=', 1)[0].trim();
			if (!/^_ga(?:_|$)/.test(name)) continue;
			for (const domain of domains) document.cookie = `${name}=; path=/; max-age=0${domain}`;
		}
	}

	function load() {
		window[disableFlag] = false;
		if (loaded) return;
		loaded = true;

		window.dataLayer = window.dataLayer || [];
		window.gtag = function gtag() {
			window.dataLayer.push(arguments);
		};

		const advertisingDenied = {
			ad_storage: 'denied',
			ad_user_data: 'denied',
			ad_personalization: 'denied'
		};
		window.gtag('consent', 'default', { ...advertisingDenied, analytics_storage: 'granted' });
		window.gtag('consent', 'default', {
			...advertisingDenied,
			analytics_storage: 'denied',
			region: consentRequiredRegions.split(' ')
		});
		window.gtag('js', new Date());
		window.gtag('config', measurementId, {
			allow_google_signals: false,
			allow_ad_personalization_signals: false
		});

		const loader = document.createElement('script');
		loader.async = true;
		loader.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
		document.head.append(loader);
	}

	function stop() {
		window[disableFlag] = true;
		deleteAnalyticsCookies();
	}

	// The four ways a visitor can get in touch. Only which one was used is sent, never the
	// address or number. Cloudflare may rewrite `mailto:` links to the last pattern.
	const leadEvents = [
		['booking_click', /^https:\/\/outlook\.office\.com\/book\//],
		['contact_form_click', /^https:\/\/client-portal\.app\.intuit\.com\/contact-form/],
		['phone_click', /^tel:/],
		['email_click', /^mailto:|\/cdn-cgi\/l\/email-protection/]
	];

	function recordLead(event) {
		// `auxclick` also fires for the right button, which opens a menu rather than the link.
		if (event.button > 1 || !loaded || status() !== 'on') return;
		const href = event.target.closest?.('a[href]')?.href;
		const name = href && leadEvents.find(([, pattern]) => pattern.test(href))?.[0];
		if (name) window.gtag('event', name);
	}
	// Capturing, so a handler that stops the click from bubbling cannot hide it.
	document.addEventListener('click', recordLead, true);
	document.addEventListener('auxclick', recordLead, true);

	// Used by `src/lib/components/AnalyticsChoice.svelte`. Each setter reports whether the
	// choice was saved for the next visit.
	window.h2Analytics = {
		status,
		optOut() {
			optedOut = true;
			stop();
			return remember('off');
		},
		optIn() {
			optedOut = false;
			if (status() === 'on') load();
			return remember(null);
		}
	};

	if (status() === 'on') load();
	else stop();
})();
