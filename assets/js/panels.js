/* ==========================================================================
   One-screen portfolio script
   Theme toggle, "See more" dialogs, contact form (Formspree).
   ========================================================================== */
(function () {
    'use strict';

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

    /* ---- About preview: show as many lines as fit in the panel ------ */
    var aboutText = document.querySelector('.about-preview');
    function fitAbout() {
        if (!aboutText) return;
        var body = aboutText.parentElement;
        var lh = parseFloat(getComputedStyle(aboutText).lineHeight) || 22;
        var lines = Math.max(2, Math.floor(body.clientHeight / lh));
        aboutText.style.webkitLineClamp = lines;
    }
    fitAbout();
    window.addEventListener('resize', fitAbout);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitAbout);

    /* ---- "See more" dialogs ------------------------------------------ */
    var dialogs = {};
    Array.prototype.forEach.call(document.querySelectorAll('dialog.dlg'), function (d) {
        dialogs[d.id.replace('dlg-', '')] = d;
    });
    var tileQuery = window.matchMedia('(max-width: 991.98px)');

    function openDlg(name) {
        var d = dialogs[name];
        if (!d || d.open) return;
        Array.prototype.forEach.call(document.querySelectorAll('dialog.dlg[open]'), function (o) { o.close(); });
        d.showModal();
        var body = d.querySelector('.dlg-body');
        if (body) body.scrollTop = 0;
        try { history.replaceState(null, '', '#' + name); } catch (e) {}
    }

    document.addEventListener('click', function (e) {
        var opener = e.target.closest('[data-open]');
        if (opener) { e.preventDefault(); openDlg(opener.getAttribute('data-open')); return; }

        /* On phones and tablets the whole tile opens its dialog */
        var tile = e.target.closest('[data-tile]');
        if (tile && tileQuery.matches && !e.target.closest('a')) {
            openDlg(tile.getAttribute('data-tile'));
            return;
        }

        var closer = e.target.closest('[data-close]');
        if (closer) { closer.closest('dialog').close(); return; }

        /* Click on the dimmed backdrop closes */
        if (e.target.tagName === 'DIALOG' && e.target.classList.contains('dlg')) e.target.close();
    });

    Object.keys(dialogs).forEach(function (name) {
        dialogs[name].addEventListener('close', function () {
            if (location.hash === '#' + name) {
                try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
            }
        });
    });

    /* Open straight from a link such as index.html#projects */
    var startName = location.hash.replace('#', '');
    if (startName && dialogs[startName]) openDlg(startName);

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
