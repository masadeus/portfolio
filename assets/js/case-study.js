// Case study lightbox: images with class "cs-zoom" open in an overlay instead of a new tab.
// Images inside the same .cs-gallery can be browsed with the arrows or the arrow keys.
(function () {
	var links = Array.prototype.slice.call(document.querySelectorAll('a.cs-zoom'));
	if (!links.length) return;

	function t(key, fallback) { return window.i18n ? window.i18n.t(key) || fallback : fallback; }

	var box = document.createElement('div');
	box.className = 'cs-lightbox';
	box.setAttribute('role', 'dialog');
	box.setAttribute('aria-modal', 'true');
	box.innerHTML =
		'<button class="cs-lightbox__close" type="button">&times;</button>' +
		'<button class="cs-lightbox__nav cs-lightbox__nav--prev" type="button">&#8249;</button>' +
		'<figure class="cs-lightbox__figure"><img class="cs-lightbox__img" alt=""><figcaption class="cs-lightbox__caption"></figcaption></figure>' +
		'<button class="cs-lightbox__nav cs-lightbox__nav--next" type="button">&#8250;</button>';
	document.body.appendChild(box);

	function labelBox() {
		box.setAttribute('aria-label', t('enlargedImage', 'Enlarged image'));
		box.querySelector('.cs-lightbox__close').setAttribute('aria-label', t('close', 'Close'));
		box.querySelector('.cs-lightbox__nav--prev').setAttribute('aria-label', t('previousImage', 'Previous image'));
		box.querySelector('.cs-lightbox__nav--next').setAttribute('aria-label', t('nextImage', 'Next image'));
	}
	labelBox();
	document.addEventListener('languagechange', labelBox);

	var img = box.querySelector('.cs-lightbox__img');
	var caption = box.querySelector('.cs-lightbox__caption');
	var prev = box.querySelector('.cs-lightbox__nav--prev');
	var next = box.querySelector('.cs-lightbox__nav--next');
	var group = [];
	var index = 0;
	var opener = null;

	function show(i) {
		index = (i + group.length) % group.length;
		var link = group[index];
		var thumb = link.querySelector('img');
		var cap = link.parentNode.querySelector('figcaption');
		img.src = link.getAttribute('href');
		img.alt = thumb ? thumb.alt : '';
		caption.textContent = cap ? cap.textContent : '';
		var many = group.length > 1;
		prev.hidden = !many;
		next.hidden = !many;
	}

	function open(link) {
		var gallery = link.closest('.cs-gallery');
		group = gallery ? Array.prototype.slice.call(gallery.querySelectorAll('a.cs-zoom')) : [link];
		opener = link;
		show(group.indexOf(link));
		box.classList.add('is-open');
		document.documentElement.classList.add('cs-lightbox-open');
		box.querySelector('.cs-lightbox__close').focus();
	}

	function close() {
		box.classList.remove('is-open');
		document.documentElement.classList.remove('cs-lightbox-open');
		img.removeAttribute('src');
		if (opener) opener.focus();
	}

	links.forEach(function (link) {
		link.addEventListener('click', function (e) {
			// keep ctrl/cmd/middle click = open in a new tab
			if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
			e.preventDefault();
			open(link);
		});
	});

	box.addEventListener('click', function (e) {
		if (e.target === box || e.target.classList.contains('cs-lightbox__close')) close();
	});
	prev.addEventListener('click', function () { show(index - 1); });
	next.addEventListener('click', function () { show(index + 1); });
	document.addEventListener('keydown', function (e) {
		if (!box.classList.contains('is-open')) return;
		if (e.key === 'Escape') close();
		else if (e.key === 'ArrowLeft' && group.length > 1) show(index - 1);
		else if (e.key === 'ArrowRight' && group.length > 1) show(index + 1);
	});
})();
