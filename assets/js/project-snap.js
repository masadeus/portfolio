// Phones: scrolling the homepage stops on each project, with the project centred on the screen.
// Each project section gets an invisible marker that covers its picture and its text
// ("Check it out" included); the page snaps to the centre of that marker (CSS: .snap-anchor).
// The snapping is gentle (proximity), so an opened project can still be read freely.
( function () {
	const sections = [ ...document.querySelectorAll( '.web-design' ) ]
	if ( !sections.length ) return

	const markers = sections.map( section => {
		const marker = document.createElement( 'div' )
		marker.className = 'snap-anchor'
		marker.setAttribute( 'aria-hidden', 'true' )
		section.appendChild( marker )
		return marker
	} )

	const place = () => {
		sections.forEach( ( section, i ) => {
			const parts = [
				section.querySelector( '.web-design__visual img' ),
				section.querySelector( '.blurb__heading' ),
				section.querySelector( '.blurb .transform-link, .web-design__content .transform-link' )
			].filter( Boolean )
			if ( !parts.length ) return
			const sectionTop = section.getBoundingClientRect().top
			let top = Infinity
			let bottom = -Infinity
			parts.forEach( el => {
				const r = el.getBoundingClientRect()
				if ( !r.height ) return
				top = Math.min( top, r.top )
				bottom = Math.max( bottom, r.bottom )
			} )
			if ( top === Infinity ) return
			markers[ i ].style.top = ( top - sectionTop ) + 'px'
			markers[ i ].style.height = ( bottom - top ) + 'px'
		} )
	}

	let queued = false
	const update = () => {
		if ( queued ) return
		queued = true
		requestAnimationFrame( () => { queued = false; place() } )
	}

	place()
	window.addEventListener( 'load', update )
	window.addEventListener( 'resize', update )
	document.addEventListener( 'languagechange', update )
	sections.forEach( s => s.querySelectorAll( 'img' ).forEach( img => img.addEventListener( 'load', update ) ) )
	// opening or closing a project moves the ones below
	document.addEventListener( 'click', event => { if ( event.target.closest( '.transform-link' ) ) setTimeout( update, 700 ) } )
} )()
