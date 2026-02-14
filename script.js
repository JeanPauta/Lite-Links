// Delay navigation on links to allow CSS transition to play
document.addEventListener('DOMContentLoaded', function () {
	const links = document.querySelectorAll('.links a');
	const NAV_DELAY = 500; // milliseconds, tweak as needed
	links.forEach(link => {
		link.addEventListener('click', function (e) {
			const href = link.getAttribute('href');
			// If no href or it's an anchor/hash or javascript, allow default
			if (!href || href.startsWith('#') || href.startsWith('javascript:')) return;
			e.preventDefault();
			link.classList.add('clicked');
			setTimeout(() => {
				// For external links, open in same way as target attribute
				const target = link.getAttribute('target');
				if (target === '_blank') {
					window.open(href, '_blank', 'noopener,noreferrer');
				} else {
					window.location.href = href;
				}
			}, NAV_DELAY);
		});
	});
});

