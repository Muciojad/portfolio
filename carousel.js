// Auto-rotating image carousel: <div class="carousel" data-interval="4500"> with .carousel-slide images and an empty .carousel-dots.
document.querySelectorAll('.carousel').forEach(function (carousel) {
    var slides = Array.prototype.slice.call(carousel.querySelectorAll('.carousel-slide'));
    var dotsWrap = carousel.querySelector('.carousel-dots');
    if (slides.length < 2 || !dotsWrap) return;

    var interval = parseInt(carousel.dataset.interval, 10) || 4500;
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var current = 0;
    var timer = null;

    var dots = slides.map(function (_, n) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel-dot';
        dot.setAttribute('aria-label', (n + 1) + ' / ' + slides.length);
        dot.addEventListener('click', function () { show(n); restart(); });
        dotsWrap.appendChild(dot);
        return dot;
    });

    function show(n) {
        slides[current].classList.remove('is-active');
        dots[current].classList.remove('is-active');
        current = (n + slides.length) % slides.length;
        slides[current].classList.add('is-active');
        dots[current].classList.add('is-active');
    }

    function start() {
        if (reduceMotion || timer) return;
        timer = setInterval(function () { show(current + 1); }, interval);
    }

    function stop() {
        clearInterval(timer);
        timer = null;
    }

    function restart() { stop(); start(); }

    carousel.addEventListener('mouseenter', stop);
    carousel.addEventListener('mouseleave', start);
    document.addEventListener('visibilitychange', function () {
        if (document.hidden) stop(); else start();
    });

    slides.forEach(function (s) { s.classList.remove('is-active'); });
    show(0);
    start();
});
