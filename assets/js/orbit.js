/* ==========================================================================
   Orbit portfolio script
   - Theme toggle
   - Floating background bubbles
   - Bubble -> panel "expand" transition (opens from the clicked bubble)
   - Soft mouse parallax on the profile
   - Contact form (Formspree, sent without leaving the page)
   ========================================================================== */
(function () {
    'use strict';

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

    /* ---- Floating background bubbles --------------------------------- */
    var bg = document.getElementById('bgBubbles');
    if (bg && !reduceMotion) {
        var count = window.innerWidth < 700 ? 9 : 16;
        var frag = document.createDocumentFragment();
        for (var i = 0; i < count; i++) {
            var b = document.createElement('span');
            var size = 18 + Math.random() * 84;
            b.style.setProperty('--x', (Math.random() * 100).toFixed(1) + '%');
            b.style.setProperty('--sz', size.toFixed(0) + 'px');
            b.style.setProperty('--dur', (18 + Math.random() * 26).toFixed(1) + 's');
            b.style.setProperty('--delay', (-Math.random() * 30).toFixed(1) + 's');
            b.style.setProperty('--dx', ((Math.random() - .5) * 160).toFixed(0) + 'px');
            b.style.setProperty('--o', (.35 + Math.random() * .5).toFixed(2));
            frag.appendChild(b);
        }
        bg.appendChild(frag);
    }

    /* ---- Staggered entrance inside each panel ------------------------ */
    var dialogs = {};
    Array.prototype.forEach.call(document.querySelectorAll('dialog.dlg'), function (d) {
        dialogs[d.id.replace('dlg-', '')] = d;

        var n = 0;
        function mark(list, base, step) {
            Array.prototype.forEach.call(list, function (el, k) {
                el.classList.add('st');
                el.style.setProperty('--d', (base + k * step) + 'ms');
            });
        }
        mark(d.querySelectorAll('.dlg-head > *'), 280, 60);
        mark(d.querySelectorAll('.sub-label'), 380, 0);
        mark(d.querySelectorAll('.about-full > *'), 420, 110);
        mark(d.querySelectorAll('.love-card'), 420, 90);
        mark(d.querySelectorAll('.skill-group'), 420, 110);
        mark(d.querySelectorAll('.tools-full .tool'), 420, 55);
        mark(d.querySelectorAll('.project'), 440, 130);
        mark(d.querySelectorAll('.freelance'), 860, 0);
        mark(d.querySelectorAll('.contact-list li'), 440, 70);
        mark(d.querySelectorAll('.contact-form .field, .contact-form .btn-main'), 520, 70);

        /* chips pop in one after another inside their group */
        Array.prototype.forEach.call(d.querySelectorAll('.skill-group'), function (g, gi) {
            mark(g.querySelectorAll('.skill-chip'), 620 + gi * 110, 45);
        });
    });

    /* ---- Open / close with the circle reveal ------------------------- */
    var lastOpener = null;

    function originOf(el) {
        var vw = window.innerWidth, vh = window.innerHeight;
        var cx = vw / 2, cy = vh / 2, r0 = 40;
        if (el) {
            var r = el.getBoundingClientRect();
            cx = r.left + r.width / 2;
            cy = r.top + r.height / 2;
            r0 = Math.max(18, Math.min(r.width, r.height) / 2);
        }
        var r1 = Math.hypot(Math.max(cx, vw - cx), Math.max(cy, vh - cy)) + 24;
        return { x: cx, y: cy, r0: r0, r1: r1 };
    }

    function openDlg(name, fromEl) {
        var d = dialogs[name];
        if (!d || d.open) return;

        /* close any other panel at once */
        Array.prototype.forEach.call(document.querySelectorAll('dialog.dlg[open]'), function (o) {
            o.classList.remove('closing');
            o.close();
        });

        lastOpener = fromEl || document.querySelector('.bubble[data-open="' + name + '"]');
        var o = originOf(fromEl || lastOpener);
        d.style.setProperty('--ox', o.x + 'px');
        d.style.setProperty('--oy', o.y + 'px');
        d.style.setProperty('--r0', o.r0 + 'px');
        d.style.setProperty('--r1', o.r1 + 'px');
        /* the disc that grows out of the bubble takes the bubble's colour */
        var solid = fromEl && fromEl.closest && fromEl.closest('.sat.solid');
        d.style.setProperty('--veil', solid ? 'var(--solid-bg)' : 'var(--dlg-bg)');

        d.classList.remove('closing');
        d.showModal();
        document.body.classList.add('dlg-open');
        var body = d.querySelector('.dlg-body');
        if (body) body.scrollTop = 0;
        try { history.replaceState(null, '', '#' + name); } catch (e) {}
    }

    function closeDlg(d) {
        if (!d || !d.open || d.classList.contains('closing')) return;

        /* shrink back to the bubble it came from (it may have moved if the page scrolled) */
        if (lastOpener) {
            var o = originOf(lastOpener);
            d.style.setProperty('--ox', o.x + 'px');
            d.style.setProperty('--oy', o.y + 'px');
            d.style.setProperty('--r0', o.r0 + 'px');
        }

        if (reduceMotion) { finish(); return; }
        d.classList.add('closing');
        var done = false;
        function finish() {
            if (done) return;
            done = true;
            d.removeEventListener('animationend', onEnd);
            d.classList.remove('closing');
            d.close();
        }
        function onEnd(e) { if (e.target === d && e.animationName === 'conceal') finish(); }
        d.addEventListener('animationend', onEnd);
        setTimeout(finish, 800); /* safety net */
    }

    document.addEventListener('click', function (e) {
        var opener = e.target.closest('[data-open]');
        if (opener) { e.preventDefault(); openDlg(opener.getAttribute('data-open'), opener); return; }

        var closer = e.target.closest('[data-close]');
        if (closer) { closeDlg(closer.closest('dialog')); return; }

        /* click on the dimmed area around the card closes */
        if (e.target.tagName === 'DIALOG' && e.target.classList.contains('dlg')) closeDlg(e.target);
    });

    Object.keys(dialogs).forEach(function (name) {
        var d = dialogs[name];
        /* Esc key: play the closing animation instead of vanishing */
        d.addEventListener('cancel', function (e) { e.preventDefault(); closeDlg(d); });
        d.addEventListener('close', function () {
            if (!document.querySelector('dialog.dlg[open]')) document.body.classList.remove('dlg-open');
            if (location.hash === '#' + name) {
                try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
            }
            if (lastOpener && lastOpener.focus) { try { lastOpener.focus({ preventScroll: true }); } catch (e) {} }
        });
    });

    /* Open straight from a link such as index.html#projects */
    var startName = location.hash.replace('#', '');
    if (startName && dialogs[startName]) {
        var startEl = document.querySelector('.bubble[data-open="' + startName + '"]');
        requestAnimationFrame(function () { openDlg(startName, startEl); });
    }

    /* ---- Soft parallax: the portrait follows the pointer a little ---- */
    var stage = document.getElementById('stage');
    if (stage && !reduceMotion && window.matchMedia('(hover: hover)').matches) {
        var tx = 0, ty = 0, cx = 0, cy = 0, raf = null;
        function tick() {
            cx += (tx - cx) * .08;
            cy += (ty - cy) * .08;
            stage.style.setProperty('--px', cx.toFixed(3));
            stage.style.setProperty('--py', cy.toFixed(3));
            if (Math.abs(tx - cx) > .002 || Math.abs(ty - cy) > .002) raf = requestAnimationFrame(tick);
            else raf = null;
        }
        window.addEventListener('pointermove', function (e) {
            tx = (e.clientX / window.innerWidth - .5) * 2;
            ty = (e.clientY / window.innerHeight - .5) * 2;
            if (!raf) raf = requestAnimationFrame(tick);
        }, { passive: true });
    }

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
})();
