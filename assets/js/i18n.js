// Language switch (English / German), shared by all pages.
//
// English lives in the HTML itself. Elements marked with data-i18n="key" get the
// German text below; their original English is read from the page on load, so
// you only ever edit English in the HTML and German in assets/js/lang/de-*.js
// (de-home.js, de-ux.js, de-ui.js). Load the page's de-*.js file before this one.
//   data-i18n="key"        → replaces the element's content (may contain links)
//   data-i18n-alt="key"    → replaces the alt text
//   data-i18n-aria="key"   → replaces aria-label
//   data-i18n-title="key"  → replaces title (tooltip)
//   data-i18n-src="key"    → replaces an image's src
// The choice is remembered in the browser; ?lang=de or ?lang=en in the address forces one.

( function () {

	// German texts shared by every page; each page adds its own from assets/js/lang/de-*.js
	const de = Object.assign( {
		// Top bar
		language: 'Sprache',
		linkedin: 'LinkedIn-Profil',
		email: 'Schreib mir eine E-Mail',
		navMain: 'Hauptnavigation',
		navProjects: 'Projekte',
		navContact: 'Kontakt',
		navCaseStudies: 'Case Studies',
		navSelectedWork: 'Ausgewählte Arbeiten',
		navUxType: 'UX Case Study',
		navUxTitle: 'Operator-Onboarding',
		navUiType: 'UI Case Study',
		navUiTitle: 'Der Symmedia Hub Colour Space',
		// Footer
		footerTagline: 'Lead Product Designer. UX/UI-Design für SaaS-Produkte, die echte Probleme lösen.',
		footerNav: 'Footer',
		footerPages: 'Seiten',
		footerProjects: 'Projekte',
		footerUx: 'UX Case Study',
		footerUi: 'UI Case Study',
		footerContact: 'Kontakt',
		footerTouch: 'Kontakt aufnehmen',
		backToTop: 'Zurück nach oben',
		backToTopShort: 'Nach oben',
		// Case-study lightbox
		enlargeImage: 'Bild vergrößern',
		enlargedImage: 'Vergrößertes Bild',
		close: 'Schließen',
		previousImage: 'Vorheriges Bild',
		nextImage: 'Nächstes Bild'
	}, window.I18N_DE || {} )

	const en = {
		seenEnough: 'Seen enough!',
		enlargedImage: 'Enlarged image',
		close: 'Close',
		previousImage: 'Previous image',
		nextImage: 'Next image',
		pageTitle: document.title,
		pageDescription: document.querySelector( 'meta[name="description"]' )?.content || ''
	}

	const attrs = [
		[ 'data-i18n-alt', 'alt' ],
		[ 'data-i18n-aria', 'aria-label' ],
		[ 'data-i18n-title', 'title' ],
		[ 'data-i18n-src', 'src' ]
	]

	// Read the English from the page
	document.querySelectorAll( '[data-i18n]' ).forEach( el => {
		en[ el.dataset.i18n ] = el.innerHTML.trim().replace( /\s+/g, ' ' )
	} )
	attrs.forEach( ( [ marker, attr ] ) => {
		document.querySelectorAll( `[${ marker }]` ).forEach( el => {
			en[ el.getAttribute( marker ) ] = el.getAttribute( attr )
		} )
	} )

	const texts = { en, de }
	let current = 'en'

	function t( key ) {
		return texts[ current ][ key ] ?? en[ key ] ?? ''
	}

	function setLanguage( lang ) {
		if ( !texts[ lang ] ) lang = 'en'
		current = lang
		document.documentElement.lang = lang

		document.querySelectorAll( '[data-i18n]' ).forEach( el => {
			let key = el.dataset.i18n
			// An open project shows "Seen enough!" instead of "Check it out"
			if ( key === 'checkItOut' && el.closest( 'section' )?.querySelector( '.project.shown' ) ) key = 'seenEnough'
			el.innerHTML = t( key )
		} )
		attrs.forEach( ( [ marker, attr ] ) => {
			document.querySelectorAll( `[${ marker }]` ).forEach( el => {
				el.setAttribute( attr, t( el.getAttribute( marker ) ) )
			} )
		} )
		document.title = t( 'pageTitle' )
		const description = document.querySelector( 'meta[name="description"]' )
		if ( description ) description.content = t( 'pageDescription' )

		document.querySelectorAll( '.topbar__lang-btn' ).forEach( btn => {
			btn.setAttribute( 'aria-pressed', btn.dataset.lang === lang ? 'true' : 'false' )
		} )

		try { localStorage.setItem( 'portfolio-lang', lang ) } catch ( e ) {}
		document.dispatchEvent( new CustomEvent( 'languagechange', { detail: lang } ) )
	}

	function initialLanguage() {
		const fromUrl = new URLSearchParams( location.search ).get( 'lang' )
		if ( fromUrl ) return fromUrl
		try {
			const saved = localStorage.getItem( 'portfolio-lang' )
			if ( saved ) return saved
		} catch ( e ) {}
		return 'en'
	}

	document.querySelectorAll( '.topbar__lang-btn' ).forEach( btn => {
		btn.addEventListener( 'click', () => setLanguage( btn.dataset.lang ) )
	} )

	window.i18n = { t, setLanguage, get language() { return current } }
	setLanguage( initialLanguage() )

} )()
