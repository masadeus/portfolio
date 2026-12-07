// Top bar: gets a light background once the page scrolls.
// On the homepage, "Albert Mas" scrolls back up without adding #top to the address.
( function () {
	const topbar = document.querySelector( '.topbar' )
	if ( !topbar ) return

	const update = () => topbar.classList.toggle( 'topbar--scrolled', window.scrollY > 10 )
	update()
	window.addEventListener( 'scroll', update, { passive: true } )

	const name = topbar.querySelector( '.topbar__name' )
	if ( name && name.getAttribute( 'href' ).startsWith( '#' ) ) {
		name.addEventListener( 'click', event => {
			event.preventDefault()
			window.scrollTo( { top: 0, behavior: 'smooth' } )
		} )
	}
} )()
