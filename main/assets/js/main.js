document.addEventListener('DOMContentLoaded', function () {

	var track = document.querySelector('.carousel-track');
	if (!track) return;

	var slides = Array.from(track.children);
	var prevBtn = document.querySelector('.carousel-btn.prev');
	var nextBtn = document.querySelector('.carousel-btn.next');
	var dotsWrapper = document.querySelector('.carousel-dots');
	var current = 0;

	// Cria os dots dinamicamente
	slides.forEach(function (_, i) {
		var dot = document.createElement('button');
		dot.classList.add('carousel-dot');
		if (i === 0) dot.classList.add('active');
		dot.setAttribute('aria-label', 'Ir para o projeto ' + (i + 1));
		dot.addEventListener('click', function () { goTo(i); });
		dotsWrapper.appendChild(dot);
	});

	var dots = Array.from(dotsWrapper.children);

	function goTo(index) {
		current = (index + slides.length) % slides.length;
		track.style.transform = 'translateX(' + (-current * 100) + '%)';
		dots.forEach(function (d, i) { d.classList.toggle('active', i === current); });
	}

	prevBtn.addEventListener('click', function () { goTo(current - 1); });
	nextBtn.addEventListener('click', function () { goTo(current + 1); });

	// Suporte a swipe no mobile
	var startX = 0;
	track.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
	track.addEventListener('touchend', function (e) {
		var diff = e.changedTouches[0].clientX - startX;
		if (Math.abs(diff) > 40) { diff < 0 ? goTo(current + 1) : goTo(current - 1); }
	});

	goTo(0);

	// Smooth scroll para os links do menu
	document.querySelectorAll('a[href^="#"]').forEach(function (link) {
		link.addEventListener('click', function (e) {
			var target = document.querySelector(this.getAttribute('href'));
			if (target) {
				e.preventDefault();
				window.scrollTo({ top: target.offsetTop - 70, behavior: 'smooth' });
			}
		});
	});

});
