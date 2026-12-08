// Phones: the first view should show the whole portrait. If the screen is too short for
// eyebrow, title, intro and portrait together, the eyebrow ("Albert Mas · Portfolio") is left out
// (class home-hero--compact, see _home.sass).
( function () {
	const hero = document.querySelector( '.home-hero' )
	const inner = hero && hero.querySelector( '.home-hero__inner' )
	if ( !inner ) return
	const phone = window.matchMedia( '(max-width: 767px)' )

	const fit = () => {
		hero.classList.remove( 'home-hero--compact' )
		if ( !phone.matches ) return
		// the hero is one screen tall (min-height 100svh, steady while the browser bar comes and goes);
		// if its content needs more, the screen is too short
		const screen = parseFloat( getComputedStyle( inner ).minHeight ) || window.innerHeight
		if ( inner.offsetHeight > screen + 1 ) hero.classList.add( 'home-hero--compact' )
	}

	let queued = false
	const update = () => {
		if ( queued ) return
		queued = true
		requestAnimationFrame( () => { queued = false; fit() } )
	}

	fit()
	window.addEventListener( 'load', update )
	window.addEventListener( 'resize', update )
	document.addEventListener( 'languagechange', update )
	hero.querySelectorAll( 'img' ).forEach( img => img.addEventListener( 'load', update ) )
} )()
