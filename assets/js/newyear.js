/**
 * ArtivicoLab New Year greeting
 * A slim strip under the header: a countdown to midnight on 1 January in
 * the visitor's own time zone, then "Happy New Year" with a small burst of
 * confetti when it lands. It sits in the page flow, covers nothing, blocks
 * nothing, and has a close button. Closing it is remembered for the season.
 *
 * Season: 1 December to 7 January. Outside it the script does nothing, so
 * it can stay wired in year after year. Preview any time with
 * ?newyear=1, or ?newyear=midnight to watch the last ten seconds.
 */
(function () {
    'use strict';

    var now = new Date();
    var q = new URLSearchParams(location.search).get('newyear');
    var y = now.getMonth() === 0 ? now.getFullYear() : now.getFullYear() + 1;
    var target = new Date(y, 0, 1, 0, 0, 0);

    if (q === 'midnight') target = new Date(Date.now() + 10500);

    var inSeason = now.getMonth() === 11 || (now.getMonth() === 0 && now.getDate() <= 7);
    if (!q && !inSeason) return;

    var KEY = 'artivicolab.newyear.closed';
    try { if (!q && localStorage.getItem(KEY) === String(y)) return; } catch (e) { /* fine */ }

    function pad(n) { return (n < 10 ? '0' : '') + n; }

    function cell(id, label) {
        return '<span class="ny-cell"><b id="' + id + '">00</b><i>' + label + '</i></span>';
    }

    function mount() {
        var strip = document.createElement('section');
        strip.className = 'ny';
        strip.setAttribute('aria-label', 'New Year greeting');
        strip.innerHTML =
            '<div class="ny-inner">' +
                '<p class="ny-msg" id="nyMsg">Happy New Year from the lab. <span>' + y + ' is almost here.</span></p>' +
                '<p class="ny-clock" id="nyClock" role="timer" aria-live="off">' +
                    cell('nyD', 'days') + cell('nyH', 'hrs') + cell('nyM', 'min') + cell('nyS', 'sec') +
                '</p>' +
                '<button class="ny-close" type="button" aria-label="Close the New Year greeting">&times;</button>' +
            '</div>';

        var header = document.querySelector('.header');
        if (header && header.parentNode) header.parentNode.insertBefore(strip, header.nextSibling);
        else document.body.insertBefore(strip, document.body.firstChild);

        var els = {
            d: strip.querySelector('#nyD'), h: strip.querySelector('#nyH'),
            m: strip.querySelector('#nyM'), s: strip.querySelector('#nyS')
        };
        var timer;

        function arrive(fresh) {
            clearInterval(timer);
            strip.classList.add('is-new');
            strip.querySelector('#nyMsg').innerHTML =
                'Happy New Year! <span>Welcome to ' + y + ', from everyone at ArtivicoLab.</span>';
            strip.querySelector('#nyClock').hidden = true;
            if (fresh) burst(strip);
        }

        function tick() {
            var left = Math.max(0, Math.floor((target - Date.now()) / 1000));
            if (left === 0) { arrive(true); return; }
            els.d.textContent = pad(Math.floor(left / 86400));
            els.h.textContent = pad(Math.floor(left % 86400 / 3600));
            els.m.textContent = pad(Math.floor(left % 3600 / 60));
            els.s.textContent = pad(left % 60);
            strip.classList.toggle('is-final', left <= 10);
        }

        if (Date.now() >= target) arrive(q === '1');
        else { tick(); timer = setInterval(tick, 1000); }

        strip.querySelector('.ny-close').addEventListener('click', function () {
            clearInterval(timer);
            try { localStorage.setItem(KEY, String(y)); } catch (e) { /* fine */ }
            strip.classList.add('is-out');
            setTimeout(function () { strip.remove(); }, 320);
        });
    }

    function burst(host) {
        if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        var colours = ['#B5392B', '#C8860D', '#2E5944', '#1A1816'];
        var box = document.createElement('div');
        box.className = 'ny-confetti';
        box.setAttribute('aria-hidden', 'true');
        for (var i = 0; i < 36; i++) {
            var p = document.createElement('span');
            p.style.left = (Math.random() * 100) + '%';
            p.style.background = colours[i % colours.length];
            p.style.animationDelay = (Math.random() * 0.5) + 's';
            p.style.setProperty('--drift', (Math.random() * 80 - 40) + 'px');
            p.style.setProperty('--spin', (Math.random() * 720 - 360) + 'deg');
            box.appendChild(p);
        }
        host.appendChild(box);
        setTimeout(function () { box.remove(); }, 3200);
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
    else mount();
})();
