// Top bar: gets a light background once the page scrolls (on the homepage the name appears then too).
// Footer links with class js-to-top scroll back up too.
( function () {
	const topbar = document.querySelector( '.topbar' )
	if ( !topbar ) return

	const update = () => topbar.classList.toggle( 'topbar--scrolled', window.scrollY > 10 )
	update()
	window.addEventListener( 'scroll', update, { passive: true } )

	// Links to a section of the same page ("Albert Mas", "Projects" on the homepage)
	// scroll there smoothly without adding #top / #work to the address
	topbar.querySelectorAll( 'a[href^="#"]' ).forEach( link => {
		link.addEventListener( 'click', event => {
			const id = link.getAttribute( 'href' ).slice( 1 )
			const target = id === 'top' ? null : document.getElementById( id )
			event.preventDefault()
			if ( target ) target.scrollIntoView( { behavior: 'smooth' } )
			else window.scrollTo( { top: 0, behavior: 'smooth' } )
		} )
	} )

	// "Case studies" menu: opens on click, closes on a click outside or Escape
	const menuButton = topbar.querySelector( '.topbar__menu-btn' )
	const menuList = topbar.querySelector( '.topbar__menu-list' )
	if ( menuButton && menuList ) {
		const setOpen = open => {
			menuButton.setAttribute( 'aria-expanded', open ? 'true' : 'false' )
			menuList.hidden = !open
		}
		// a choice in the menu closes it (phones: Projects / Case studies scroll on the homepage)
		menuList.querySelectorAll( 'a' ).forEach( link => link.addEventListener( 'click', () => setOpen( false ) ) )
		menuButton.addEventListener( 'click', event => {
			event.stopPropagation()
			setOpen( menuList.hidden )
		} )
		document.addEventListener( 'click', event => {
			if ( !menuList.hidden && !event.target.closest( '.topbar__menu' ) ) setOpen( false )
		} )
		document.addEventListener( 'keydown', event => {
			if ( event.key === 'Escape' && !menuList.hidden ) { setOpen( false ); menuButton.focus() }
		} )
	}

	// "Back to top" in the footer
	document.querySelectorAll( '.js-to-top' ).forEach( link => {
		link.addEventListener( 'click', event => {
			event.preventDefault()
			window.scrollTo( { top: 0, behavior: 'smooth' } )
		} )
	} )
} )()
