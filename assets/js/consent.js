/**
 * Cookie banner for Google Analytics. See CLAUDE.md "Cookie banner and consent".
 * The Consent Mode defaults and the saved-choice restore live in each page's
 * inline head script, which also sets <html data-ga> only when gtag.js loads
 * (live host, no owner flag). No data-ga, no banner.
 */
(function () {
    var KEY = 'artivicolab.consent';
    var ASKED = /^(Europe\/|Arctic\/|Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe)|Asia\/(Nicosia|Famagusta)|Indian\/(Reunion|Mayotte)|America\/(Guadeloupe|Martinique|Cayenne|Marigot))/;
    if (!document.documentElement.hasAttribute('data-ga')) return;

    function saved() {
        try { return localStorage.getItem(KEY); } catch (e) { return null; }
    }
    function inEurope() {
        try { return ASKED.test(Intl.DateTimeFormat().resolvedOptions().timeZone || 'Europe/'); } catch (e) { return true; }
    }
    function dropGaCookies() {
        var host = location.hostname.replace(/^www\./, '');
        document.cookie.split(';').forEach(function (c) {
            var name = c.split('=')[0].trim();
            if (name !== '_ga' && name.indexOf('_ga_') !== 0) return;
            ['', ';domain=' + host, ';domain=.' + host].forEach(function (d) {
                document.cookie = name + '=;path=/;max-age=0' + d;
            });
        });
    }
    function placeAbove(el) {
        var f = document.querySelector('.footer');
        var h = f && getComputedStyle(f).position === 'fixed' ? f.offsetHeight : 0;
        el.style.bottom = (h + 16) + 'px';
    }

    var opener = null;
    function choose(el, v) {
        try { localStorage.setItem(KEY, v); } catch (e) {}
        window.gtag('consent', 'update', { analytics_storage: v });
        if (v === 'denied') dropGaCookies();
        el.remove();
        if (opener) opener.focus();
        opener = null;
    }

    function show(focus) {
        var el = document.getElementById('consent');
        if (!el) {
            el = document.createElement('div');
            el.id = 'consent';
            el.className = 'consent';
            el.setAttribute('role', 'dialog');
            el.setAttribute('aria-label', 'Cookie choice');
            el.innerHTML =
                '<p class="consent-text">We use Google Analytics to count visits. It saves small cookies, with no name or contact details. ' +
                (inEurope() ? 'Nothing is counted until you tap Accept.' : 'Tap Decline to stop it.') +
                ' <a href="privacy.html" class="consent-more">Privacy</a></p>' +
                '<div class="consent-btns">' +
                '<button type="button" class="consent-btn" data-v="denied">Decline</button>' +
                '<button type="button" class="consent-btn" data-v="granted">Accept</button>' +
                '</div>';
            el.addEventListener('click', function (e) {
                var b = e.target.closest('[data-v]');
                if (b) choose(el, b.getAttribute('data-v'));
            });
            document.body.insertBefore(el, document.body.firstChild);
            placeAbove(el);
            var f = document.querySelector('.footer');
            if (f && window.ResizeObserver) new ResizeObserver(function () { if (el.isConnected) placeAbove(el); }).observe(f);
        }
        if (focus) el.querySelector('.consent-btn').focus();
    }

    document.addEventListener('click', function (e) {
        var a = e.target.closest('[data-consent-open]');
        if (!a) return;
        e.preventDefault();
        opener = a;
        show(true);
    });

    var v = saved();
    if (v !== 'granted' && v !== 'denied') show(false);
})();
