/**
 * ArtivicoLab, the year at a glance
 * A small tab on the top edge of the sticky footer. Pressed, it opens a
 * panel listing every shipped app in launch order, grouped by year, with
 * one line on what each one is. Nothing opens on its own; the × button,
 * Escape, or a click outside closes it.
 *
 * Order is the app id in data.js, which follows launch order. The one
 * line comes from each app's "glance" field. data.js is only on the
 * homepage and the showcase, so other pages fetch it on first open.
 *
 * Season: 1 December to 7 January, like the greeting and the lights.
 * Preview any time with ?glance=1.
 */
(function () {
    'use strict';

    var now = new Date();
    var forced = new URLSearchParams(location.search).get('glance') === '1';
    var inSeason = now.getMonth() === 11 || (now.getMonth() === 0 && now.getDate() <= 7);
    if (!forced && !inSeason) return;

    // The year being wrapped up: in January it is still last year.
    var YEAR = now.getMonth() === 0 ? now.getFullYear() - 1 : now.getFullYear();

    var tab, panel, footer;

    function apps() {
        return SHOWCASE_WEBSITES
            .filter(function (w) { return w.category === 'application'; })
            .slice()
            .sort(function (a, b) { return a.id - b.id; });
    }

    function withData(done) {
        if (typeof SHOWCASE_WEBSITES !== 'undefined') { done(); return; }
        var s = document.createElement('script');
        s.src = 'assets/js/data.js';
        s.onload = done;
        document.head.appendChild(s);
    }

    function pad(n) { return (n < 10 ? '0' : '') + n; }

    function esc(t) {
        return String(t).replace(/[&<>"]/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
        });
    }

    function build() {
        var list = apps();
        var years = {}, order = [];
        list.forEach(function (w) {
            var y = String(w.metadata.created).slice(0, 4);
            if (!years[y]) { years[y] = []; order.push(y); }
            years[y].push(w);
        });
        var thisYear = (years[String(YEAR)] || []).length;

        var html =
            '<div class="glance-head">' +
                '<p class="glance-kicker">The lab, at a glance</p>' +
                '<h2 class="glance-title" id="glanceTitle">' + YEAR + ' in apps</h2>' +
                '<p class="glance-sum">' + list.length + ' apps shipped so far, ' + thisYear + ' of them this year. Here they are in the order they launched.</p>' +
                '<button class="glance-close" type="button" aria-label="Close">&times;</button>' +
            '</div>' +
            '<div class="glance-body">';
        var n = 0;
        order.forEach(function (y) {
            html += '<h3 class="glance-year"><span>' + y + '</span><i>' + years[y].length + ' launched</i></h3><ol class="glance-list">';
            years[y].forEach(function (w) {
                n++;
                html += '<li><span class="glance-n">' + pad(n) + '</span>' +
                    '<a class="glance-name" href="' + esc(w.url) + '" target="_blank" rel="noopener">' + esc(w.title) + '</a>' +
                    '<span class="glance-what">' + esc(w.glance || w.metadata.type) + '</span>' +
                    (n === list.length ? '<span class="glance-new">Newest</span>' : '') +
                    '</li>';
            });
            html += '</ol>';
        });
        html += '<p class="glance-foot">Thank you for following along. More in ' + (YEAR + 1) + '.</p></div>';

        panel = document.createElement('section');
        panel.className = 'glance';
        panel.id = 'glancePanel';
        panel.setAttribute('role', 'dialog');
        panel.setAttribute('aria-labelledby', 'glanceTitle');
        panel.innerHTML = html;
        panel.querySelector('.glance-close').addEventListener('click', close);
        document.body.appendChild(panel);
    }

    function open() {
        withData(function () {
            if (!panel) build();
            place();
            panel.classList.add('is-open');
            tab.setAttribute('aria-expanded', 'true');
            panel.querySelector('.glance-close').focus({ preventScroll: true });
        });
    }

    function close() {
        if (!panel || !panel.classList.contains('is-open')) return;
        panel.classList.remove('is-open');
        tab.setAttribute('aria-expanded', 'false');
        tab.focus({ preventScroll: true });
    }

    // The footer's height changes as it wraps on small screens; keep the
    // tab sitting on its top edge and the panel just above it.
    function place() {
        var h = footer ? footer.getBoundingClientRect().height : 0;
        document.documentElement.style.setProperty('--glance-foot', h + 'px');
    }

    function mount() {
        footer = document.querySelector('.footer');
        if (!footer) return;

        tab = document.createElement('button');
        tab.type = 'button';
        tab.className = 'glance-tab';
        tab.setAttribute('aria-expanded', 'false');
        tab.setAttribute('aria-controls', 'glancePanel');
        tab.innerHTML = YEAR + ' at a glance <span aria-hidden="true">&#9652;</span>';
        tab.addEventListener('click', function () {
            if (panel && panel.classList.contains('is-open')) close(); else open();
        });
        document.body.appendChild(tab);

        place();
        window.addEventListener('resize', place);
        if (window.ResizeObserver) new ResizeObserver(place).observe(footer);

        document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
        document.addEventListener('click', function (e) {
            if (panel && panel.classList.contains('is-open') && !panel.contains(e.target) && !tab.contains(e.target)) close();
        });

        if (forced) open();
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
    else mount();
})();
