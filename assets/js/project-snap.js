// Phones, homepage: a quick swipe goes straight to the next (or previous) stop,
// a slow drag scrolls normally. Stops: the top of the page, each project centred on the screen,
// the case studies, contact and the end of the page.
// Each project gets an invisible marker (.snap-anchor) covering its picture and its text.
// If the next stop is far away (for example inside an opened project), the swipe scrolls normally,
// so long texts can still be read.
( function () {
	const sections = [ ...document.querySelectorAll( '.web-design' ) ]
	if ( !sections.length ) return
	const phone = window.matchMedia( '(max-width: 767px)' )

	const markers = sections.map( section => {
		const marker = document.createElement( 'div' )
		marker.className = 'snap-anchor'
		marker.setAttribute( 'aria-hidden', 'true' )
		section.appendChild( marker )
		return marker
	} )

	// Put each marker over the project's picture, title and "Check it out"
	const place = () => {
		sections.forEach( ( section, i ) => {
			const parts = [
				section.querySelector( '.web-design__visual img' ),
				section.querySelector( '.blurb__heading' ),
				section.querySelector( '.blurb .transform-link, .web-design__content .transform-link' )
			].filter( Boolean )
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

	// Scroll positions of all stops, top to bottom
	const stops = () => {
		const y = window.scrollY
		const h = window.innerHeight
		const list = [ 0 ]
		markers.forEach( m => {
			const r = m.getBoundingClientRect()
			if ( r.height ) list.push( Math.round( y + r.top + r.height / 2 - h / 2 ) )
		} )
		document.querySelectorAll( '.showcase, .contact' ).forEach( el => list.push( Math.round( y + el.getBoundingClientRect().top ) ) )
		list.push( document.documentElement.scrollHeight - h )
		return list.sort( ( a, b ) => a - b )
	}

	// Swipe detection
	let startY = 0
	let startScroll = 0
	let samples = []

	window.addEventListener( 'touchstart', event => {
		if ( !phone.matches || event.touches.length !== 1 ) return
		startY = event.touches[ 0 ].clientY
		startScroll = window.scrollY
		samples = [ { y: startY, t: event.timeStamp } ]
	}, { passive: true } )

	window.addEventListener( 'touchmove', event => {
		if ( !samples.length ) return
		samples.push( { y: event.touches[ 0 ].clientY, t: event.timeStamp } )
		if ( samples.length > 6 ) samples.shift()
	}, { passive: true } )

	window.addEventListener( 'touchend', event => {
		if ( !phone.matches || samples.length < 2 ) { samples = []; return }
		const last = samples[ samples.length - 1 ]
		const first = samples[ 0 ]
		const dt = Math.max( 1, last.t - first.t )
		const speed = ( first.y - last.y ) / dt          // px per ms, positive = scrolling down
		const distance = startY - last.y
		samples = []
		if ( Math.abs( speed ) < 0.5 || Math.abs( distance ) < 30 ) return   // slow drag: normal scrolling

		const down = speed > 0
		const list = stops()
		const target = down
			? list.find( s => s > startScroll + 10 )
			: [ ...list ].reverse().find( s => s < startScroll - 10 )
		if ( target === undefined ) return
		if ( Math.abs( target - startScroll ) > window.innerHeight * 1.6 ) return   // far away: normal scrolling

		// stop the browser's own momentum, then glide to the stop
		const root = document.documentElement
		root.style.overflow = 'hidden'
		requestAnimationFrame( () => {
			root.style.overflow = ''
			window.scrollTo( { top: target, behavior: 'smooth' } )
		} )
	}, { passive: true } )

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
