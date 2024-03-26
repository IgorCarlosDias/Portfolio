(function($) {

	var	$window = $(window),
		$body = $('body'),
		$header = $('#header'),
		$banner = $('#banner');

	// Breakpoints.
		breakpoints({
			xlarge:	'(max-width: 1680px)',
			large:	'(max-width: 1280px)',
			medium:	'(max-width: 980px)',
			small:	'(max-width: 736px)',
			xsmall:	'(max-width: 480px)'
		});

	// Play initial animations on page load.
		$window.on('load', function() {
			window.setTimeout(function() {
				$body.removeClass('is-preload');
			},);
		});

	// Header.
		if ($banner.length > 0
		&&	$header.hasClass('alt')) {

			$window.on('resize', function() { $window.trigger('scroll'); });

			$banner.scrollex({
				bottom:		$header.outerHeight(),
				terminate:	function() { $header.removeClass('alt'); },
				enter:		function() { $header.addClass('alt'); },
				leave:		function() { $header.removeClass('alt'); }
			});

		}

	// Menu.
		var $menu = $('#menu');

		$menu._locked = false;

		$menu._lock = function() {

			if ($menu._locked)
				return false;

			$menu._locked = true;

			window.setTimeout(function() {
				$menu._locked = false;
			}, 350);

			return true;

		};

		$menu._show = function() {

			if ($menu._lock())
				$body.addClass('is-menu-visible');

		};

		$menu._hide = function() {

			if ($menu._lock())
				$body.removeClass('is-menu-visible');

		};

		$menu._toggle = function() {

			if ($menu._lock())
				$body.toggleClass('is-menu-visible');

		};

		$menu
			.appendTo($body)
			.on('click', function(event) {

				event.stopPropagation();

				// Hide.
					$menu._hide();

			})
			.find('.inner')
				.on('click', '.close', function(event) {

					event.preventDefault();
					event.stopPropagation();
					event.stopImmediatePropagation();

					// Hide.
						$menu._hide();

				})
				.on('click', function(event) {
					event.stopPropagation();
				})
				.on('click', 'a', function(event) {

					var href = $(this).attr('href');

					event.preventDefault();
					event.stopPropagation();

					// Hide.
						$menu._hide();

					// Redirect.
						window.setTimeout(function() {
							window.location.href = href;
						}, 350);

				});

		$body
			.on('click', 'a[href="#menu"]', function(event) {

				event.stopPropagation();
				event.preventDefault();

				// Toggle.
					$menu._toggle();

			})
			.on('keydown', function(event) {

				// Hide on escape.
					if (event.keyCode == 27)
						$menu._hide();

			});

})(jQuery);

//Efeito suave ao clicar no menu

document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.botao').forEach(function(botao) {
        botao.addEventListener('click', function(evento) {
            evento.preventDefault();

            // Obtém o atributo data-target do link
            var destinoId = this.getAttribute('data-target');

            // Verifica se o destino está definido
            if (destinoId) {
                // Encontra o elemento de destino pelo ID
                var destino = document.querySelector(destinoId);

                // Verifica se o elemento de destino existe
                if (destino) {
                    // Obtém a posição do destino em relação ao topo da página
                    var posicaoDestino = destino.offsetTop - 77;

                    // Chama a função de animação de rolagem
                    smoothScrollTo(posicaoDestino);
                }
            }
        });
    });

	// Efeito Scroll Down
	document.addEventListener('DOMContentLoaded', function() {
		document.querySelectorAll('.scrolldown').forEach(function(scrolldown) {
			scrolldown.addEventListener('click', function(evento) { // Corrigido para scrolldown
				evento.preventDefault();
	
				// Obtém o atributo data-target do link
				var destinoId = this.getAttribute('data-target');
	
				// Verifica se o destino está definido
				if (destinoId) {
					// Encontra o elemento de destino pelo ID
					var destino = document.querySelector(destinoId);
	
					// Verifica se o elemento de destino existe
					if (destino) {
						// Obtém a posição do destino em relação ao topo da página
						var posicaoDestino = destino.offsetTop - 77;
	
						// Chama a função de animação de rolagem
						smoothScrollTo(posicaoDestino);
					}
				}
			});
		});
	});
	
	

    // Função para animação suave de rolagem
    function smoothScrollTo(targetPosition) {
        var startPosition = window.pageYOffset;
        var distance = targetPosition - startPosition;
        var duration = 500; // Tempo de duração da animação em milissegundos
        var startTime;

        // Função de animação
        function animation(currentTime) {
            if (startTime === undefined) startTime = currentTime;
            var elapsedTime = currentTime - startTime;
            var scrollPosition = easeInOut(elapsedTime, startPosition, distance, duration);
            window.scrollTo(0, scrollPosition);
            if (elapsedTime < duration) requestAnimationFrame(animation);
        }

        // Função de suavização (easing)
        function easeInOut(t, b, c, d) {
            t /= d / 2;
            if (t < 1) return c / 2 * t * t + b;
            t--;
            return -c / 2 * (t * (t - 2) - 1) + b;
        }

        // Inicia a animação
        requestAnimationFrame(animation);
    }
});


// scroll down
document.addEventListener('DOMContentLoaded', function() {
    // Adiciona um evento de clique ao elemento com a classe 'scrolldown'
    document.querySelectorAll('.scrolldown').forEach(function(scrolldown) {
        scrolldown.addEventListener('click', function(evento) {
            evento.preventDefault();

            // Obtém o atributo data-target do link
            var destinoId = this.getAttribute('data-target');

            // Verifica se o destino está definido
            if (destinoId) {
                // Encontra o elemento de destino pelo ID
                var destino = document.querySelector(destinoId);

                // Verifica se o elemento de destino existe
                if (destino) {
                    // Obtém a posição do destino em relação ao topo da página
                    var posicaoDestino = destino.offsetTop - 77;

                    // Chama a função de animação de rolagem
                    smoothScrollTo(posicaoDestino);
                }
            }
        });
    });
	
	// Função para animação suave de rolagem
    function smoothScrollTo(targetPosition) {
        var startPosition = window.pageYOffset;
        var distance = targetPosition - startPosition;
        var duration = 500; // Tempo de duração da animação em milissegundos
        var startTime;

        // Função de animação
        function animation(currentTime) {
            if (startTime === undefined) startTime = currentTime;
            var elapsedTime = currentTime - startTime;
            var scrollPosition = easeInOut(elapsedTime, startPosition, distance, duration);
            window.scrollTo(0, scrollPosition);
            if (elapsedTime < duration) requestAnimationFrame(animation);
        }

        // Função de suavização (easing)
        function easeInOut(t, b, c, d) {
            t /= d / 2;
            if (t < 1) return c / 2 * t * t + b;
            t--;
            return -c / 2 * (t * (t - 2) - 1) + b;
        }

        // Inicia a animação
        requestAnimationFrame(animation);
    }
});



// experiencia


$(function() {
    $('a.page-scroll').bind('click', function(event) {
        var $anchor = $(this);
        $('html, body').stop().animate({
            scrollTop: $($anchor.attr('href')).offset().top
        }, 1500, 'easeInOutExpo');
        event.preventDefault();
    });
});

// Highlight the top nav as scrolling occurs
$('body').scrollspy({
    target: '.navbar-fixed-top'
})

// Closes the Responsive Menu on Menu Item Click
$('.navbar-collapse ul li a').click(function() {
    $('.navbar-toggle:visible').click();
});

// seta scroll

document.addEventListener('DOMContentLoaded', function() {
    var setaScroll = document.querySelector('.seta-scroll');

    function animarSeta() {
        setaScroll.style.transform = 'translateY(100%)';
        setaScroll.style.opacity = '0';

        setTimeout(function() {
            setaScroll.classList.add('hidden');
            setaScroll.style.transform = 'translateY(0)';
            setaScroll.style.opacity = '1';

            setTimeout(function() {
                setaScroll.classList.remove('hidden');
                animarSeta();
            }, 1000); // Tempo de espera antes de reiniciar a animação (1000ms = 1 segundo)
        }, 500); // Tempo de espera antes de ocultar a imagem (500ms = 0.5 segundos)
    }

    animarSeta();
});
