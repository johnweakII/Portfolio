/* ==========================================================================
   Portfolio script - lightweight version
   Only cheap work: theme toggle, one throttled scroll handler, AOS reveal once.
   ========================================================================== */
(function () {
    'use strict';

    var root = document.documentElement;
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---- Theme ------------------------------------------------------- */
    var themeBtn = document.getElementById('switchTheme');
    var currentTheme = 'dark';
    try { currentTheme = localStorage.getItem('theme') || 'dark'; } catch (e) {}

    function setTheme(theme) {
        currentTheme = theme;
        document.body.setAttribute('data-bs-theme', theme);
        try { localStorage.setItem('theme', theme); } catch (e) {}
        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute('content', theme === 'dark' ? '#08080b' : '#f4f4f6');
        if (themeBtn) {
            themeBtn.innerHTML = theme === 'dark' ? '<i class="bi bi-sun-fill"></i>' : '<i class="bi bi-moon-stars-fill"></i>';
        }
    }
    setTheme(currentTheme);
    if (themeBtn) {
        themeBtn.addEventListener('click', function () { setTheme(currentTheme === 'dark' ? 'light' : 'dark'); });
    }

    /* ---- Scroll reveal: play once, short, off for reduced motion ----- */
    if (window.AOS) {
        AOS.init({ once: true, duration: reduceMotion ? 0 : 500, offset: 30, easing: 'ease-out', disable: reduceMotion });
    }

    /* ---- One scroll handler, batched into animation frames ----------- */
    var header = document.getElementById('header');
    var offcanvas = document.getElementById('offcanvasNavbar');
    var toTop = document.getElementById('backToTopButton');
    var bar = document.getElementById('scrollProgress');
    var ticking = false;
    var isFixed = false, topShown = false;

    function onScroll() {
        var y = window.scrollY;

        var fixed = y > 30;
        if (fixed !== isFixed) {
            isFixed = fixed;
            header.classList.toggle('fixed-top', fixed);
            offcanvas.classList.toggle('fixedHeaderNavbar', fixed);
        }

        var show = y > 400;
        if (show !== topShown) {
            topShown = show;
            toTop.classList.toggle('visible', show);
        }

        var max = root.scrollHeight - window.innerHeight;
        if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
        ticking = false;
    }
    window.addEventListener('scroll', function () {
        if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
    }, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();

    /* ---- Contact form (Formspree, sent without leaving the page) ---- */
    var form = document.getElementById('contactForm');
    var statusEl = document.getElementById('formStatus');
    var submitBtn = document.getElementById('formSubmit');
    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            if (!form.checkValidity()) { form.reportValidity(); return; }
            var label = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';
            statusEl.className = 'form-status';
            statusEl.textContent = '';
            fetch(form.action, { method: 'POST', body: new FormData(form), headers: { 'Accept': 'application/json' } })
                .then(function (res) {
                    if (res.ok) {
                        form.reset();
                        statusEl.className = 'form-status ok';
                        statusEl.textContent = 'Thanks! Your message was sent. I will reply by email soon.';
                    } else {
                        throw new Error('bad response');
                    }
                })
                .catch(function () {
                    statusEl.className = 'form-status err';
                    statusEl.innerHTML = 'Could not send the message. Please try again or email <a href="mailto:johnraybanggay@gmail.com">johnraybanggay@gmail.com</a>.';
                })
                .then(function () { submitBtn.disabled = false; submitBtn.innerHTML = label; });
        });
    }

    /* ---- Button ripple (click feedback) ------------------------------ */
    if (!reduceMotion) {
        document.addEventListener('click', function (e) {
            var btn = e.target.closest('.primary-bg-btn, .secondary-bg-btn, .tertiary-bg-btn, .btn-showcase');
            if (!btn) return;
            var r = btn.getBoundingClientRect();
            var dot = document.createElement('span');
            dot.className = 'ripple';
            dot.style.left = (e.clientX - r.left) + 'px';
            dot.style.top = (e.clientY - r.top) + 'px';
            btn.appendChild(dot);
            setTimeout(function () { dot.remove(); }, 700);
        });
    }
})();

/* Used by the back-to-top button's onclick */
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}
