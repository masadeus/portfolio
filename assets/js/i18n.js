// Language switch for the homepage (English / German).
//
// English lives in the HTML itself. Elements marked with data-i18n="key" get the
// German text below; their original English is read from the page on load, so
// you only ever edit English in index.html and German here.
//   data-i18n="key"        → replaces the element's content (may contain links)
//   data-i18n-alt="key"    → replaces the alt text
//   data-i18n-aria="key"   → replaces aria-label
//   data-i18n-title="key"  → replaces title (tooltip)
//   data-i18n-src="key"    → replaces an image's src
// The choice is remembered in the browser; ?lang=de or ?lang=en in the address forces one.

( function () {

	const de = {
		// Top bar
		language: 'Sprache',
		linkedin: 'LinkedIn-Profil',
		email: 'Schreib mir eine E-Mail',

		// Hero
		heroTitle: 'Hi, ich bin Albert.<br>Ich gestalte<br>digitale Produkte.',
		heroLead: 'Mit über 12 Jahren Erfahrung in UX/UI-Design und Spezialisierung auf SaaS-Anwendungen gestalte ich nutzerfreundliche, ansprechende und barrierefreie digitale Produkte, die echte Probleme lösen und Mehrwert für Kunden und Unternehmen schaffen.',
		seeWork: 'Meine Arbeiten ansehen',
		portrait: 'Porträt von Albert Mas',

		// Project links (the text changes when a project is open)
		checkItOut: 'Mehr erfahren',
		seenEnough: 'Genug gesehen!',

		// Symmedia
		symmediaShort: 'Ein SaaS-Tool für die sichere Fernwartung von Industriemaschinen',
		symmedia1: 'Der <a href="https://symmedia.de/" target="_blank" rel="noopener">Symmedia Hub</a> ist eine Plattform, die Maschinenhersteller, Betreiber und Servicepartner sicher miteinander verbindet.',
		symmedia2: 'Als Lead Product Designer war ich für das UX- und UI-Design der Plattform verantwortlich – zu viel, um es in einem Satz zu erklären. Wirf einen Blick in die UX- oder die UI-Case-Study des Projekts.',

		// Automat.li
		automatliShort: 'Automat.li ist eine App für Rechnungsfreigabe und Buchhaltung',
		automatli1: 'Komplexe Anwendungen zu gestalten ist spannend. Es bedeutet, Dinge zu erschaffen, die es so noch nicht gab. Um Nutzer zu verstehen, braucht es gute User Research: ihre mentalen Modelle erfassen und sie zu Personas zusammenfassen.',
		automatli2: 'Komplexe Workflows brauchen kreative Lösungen, damit der Kontext sichtbar und die kognitive Last gering bleibt.',
		automatli3: 'Ein herausfordernder, aber ohne Zweifel auch ein sehr lohnender Prozess.',
		automatli4: 'Automat.li ist eine dieser komplexen Anwendungen. Ich war nicht nur für die User Experience verantwortlich, sondern auch für das UI-Design und die Front-End-Entwicklung.',

		// Sojournal
		sojournalShort: 'Sojournal ist ein Online-Trendmagazin',
		sojournal1: 'Sojournal ist ein Interior-Design-Magazin, das Räume, Designer und Trends kuratiert, die uns inspirieren. Ein Ort für die urbane, vernetzte Kultur, die Inspiration jenseits des Mainstreams sucht.',
		sojournal2: 'Für <a href="https://sojournal.de/" target="_blank" rel="noopener">Sojournal</a> habe ich das Front-End des Magazins und des Onlineshops umgesetzt.',
		sojournal3: 'Serverseitig nutzten wir ein CMS von <a href="https://yoocon.de/" target="_blank" rel="noopener">Yoocon Studio</a> in Berlin.',

		// ABK
		abkShort: 'Die ABK ist die Staatliche Akademie der Bildenden Künste Stuttgart',
		abk1: 'Während meiner Zeit bei <a href="https://cdlx.de/" target="_blank" rel="noopener">CDLX</a> habe ich den Entwurf für die ABK-Website gemacht. Mit generativem Design war es ein radikaler Ansatz für Usability und der Versuch, einen Mittelweg zwischen Chaos und Harmonie zu finden.',
		abk2: 'Ich wollte eine Oberfläche schaffen, die sich ständig weiterentwickelt und aus verschiedenen Variablen entsteht, zum Beispiel aus dem Verlauf der Nutzer.',
		abk3: 'UX-Begriffe wie „Wiedererkennung“ spielen dabei kaum eine Rolle. Stattdessen führen Komposition und Hierarchie der einzeln generierten Elemente die Nutzer ganz selbstverständlich.',
		abk4: 'Um der UI einen strukturellen Rahmen zu geben, habe ich ein Raster entworfen, dessen Proportionen auf dem Goldenen Schnitt basieren und in das sich die visuellen Elemente einfügen. Das harmonisierte die UI und bildete ein Gegengewicht zum anfänglichen Chaos.',

		// Contact
		contactTitle: 'Kontakt',
		contactImage: 'assets/img/contact-visual-de.svg',
		contactAlt: 'Kontaktdaten',

		// Page
		pageDescription: 'Portfolio von Albert Mas, UX/UI-Designer'
	}

	const en = {
		seenEnough: 'Seen enough!',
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
