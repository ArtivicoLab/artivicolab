/**
 * ArtivicoLab Christmas decorations
 * A string of lights swagged under the header, a holly sprig by the name,
 * and light snow drifting behind the text. Decor only: nothing covers the
 * page, nothing takes a click (pointer-events: none throughout).
 *
 * Season: 1 December to 7 January, so it can stay wired in year to year.
 * Preview any time with ?xmas=1.
 *
 * Two rules carried over from the runway lights (see CLAUDE.md):
 * - Colour, not white. White snow vanishes on cream paper, so the flakes
 *   are a cool ink blue and the bulbs glow by getting richer.
 * - Slow. Bulbs breathe over several seconds and never flash. Under
 *   prefers-reduced-motion the bulbs hold steady and the snow stays off.
 */
(function () {
    'use strict';

    var now = new Date();
    var forced = new URLSearchParams(location.search).get('xmas') === '1';
    var inSeason = now.getMonth() === 11 || (now.getMonth() === 0 && now.getDate() <= 7);
    if (!forced && !inSeason) return;

    var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var SVGNS = 'http://www.w3.org/2000/svg';
    // Each bulb: [glass when off, glass when lit, hot core when lit]. Off is
    // the flat ink colour of the paper; lit is saturated with a pale core
    // where the filament burns. Neighbours alternate between the two.
    var BULBS = [
        ['#B5392B', '#E8412F', '#FFC2A8'],
        ['#2E5944', '#2FB36A', '#C9F5D4'],
        ['#C8860D', '#F5AE1B', '#FFF0B3'],
        ['#2F4A7A', '#3C7BE6', '#CFE0FF']
    ];

    function el(name, attrs) {
        var n = document.createElementNS(SVGNS, name);
        for (var k in attrs) n.setAttribute(k, attrs[k]);
        return n;
    }

    /* ── Lights under the header ── */
    function lights(header) {
        var wrap = document.createElement('div');
        wrap.className = 'xmas-lights';
        wrap.setAttribute('aria-hidden', 'true');
        header.appendChild(wrap);

        function draw() {
            var w = header.clientWidth;
            var small = w < 640;
            var span = small ? 120 : 190;      // hook to hook
            var sag = small ? 9 : 12;          // how far the wire droops
            var per = small ? 3 : 4;           // bulbs per swag
            var segs = Math.max(2, Math.round(w / span));
            var seg = w / segs;
            var svg = el('svg', { width: w, height: sag + 30, viewBox: '0 0 ' + w + ' ' + (sag + 30) });
            var defs = el('defs', {}), blur = el('filter', { id: 'xmas-halo', x: '-150%', y: '-150%', width: '400%', height: '400%' });
            blur.appendChild(el('feGaussianBlur', { stdDeviation: small ? 3 : 4 }));
            defs.appendChild(blur); svg.appendChild(defs);
            var d = '', i, j, n = 0;
            for (i = 0; i < segs; i++) {
                var x0 = i * seg, x1 = x0 + seg;
                d += (i ? '' : 'M0,1 ') + 'Q' + (x0 + seg / 2) + ',' + (1 + sag * 2) + ' ' + x1 + ',1 ';
                for (j = 1; j <= per; j++) {
                    var t = j / (per + 1);
                    var x = x0 + seg * t;
                    var y = 1 + 2 * (1 - t) * t * sag * 2;
                    var g = el('g', { 'class': 'xmas-bulb', transform: 'translate(' + x.toFixed(1) + ',' + y.toFixed(1) + ') rotate(' + ((t - 0.5) * -28).toFixed(1) + ')' });
                    var b = BULBS[n % BULBS.length];
                    var cy = small ? 7.4 : 8.4, ry = small ? 5 : 6, rx = small ? 3.2 : 3.8;
                    if (n % 2) g.classList.add('is-odd');
                    g.appendChild(el('rect', { x: -2.2, y: 0, width: 4.4, height: 3.4, rx: 0.8, fill: '#4A453E' }));
                    // Off: the flat glass with a faint highlight
                    g.appendChild(el('ellipse', { cx: 0, cy: cy, rx: rx, ry: ry, fill: b[0] }));
                    g.appendChild(el('ellipse', { cx: -1.1, cy: cy - 1.4, rx: 0.9, ry: 1.8, fill: 'rgba(255,248,225,.55)' }));
                    // Lit: halo, bright glass, hot core, sharp highlight, faded in over the top
                    var lit = el('g', { 'class': 'xmas-lit' });
                    lit.appendChild(el('circle', { cx: 0, cy: cy, r: ry * 1.7, fill: b[1], filter: 'url(#xmas-halo)', opacity: 0.7 }));
                    lit.appendChild(el('ellipse', { cx: 0, cy: cy, rx: rx, ry: ry, fill: b[1] }));
                    lit.appendChild(el('ellipse', { cx: 0, cy: cy + 0.6, rx: rx * 0.55, ry: ry * 0.55, fill: b[2], opacity: 0.85 }));
                    lit.appendChild(el('ellipse', { cx: -1.2, cy: cy - 1.6, rx: 0.8, ry: 1.6, fill: '#FFFFFF', opacity: 0.8 }));
                    g.appendChild(lit);
                    svg.appendChild(g);
                    n++;
                }
            }
            svg.insertBefore(el('path', { d: d, fill: 'none', stroke: '#2B2724', 'stroke-width': 1.1, opacity: 0.75 }), defs.nextSibling);
            wrap.textContent = '';
            wrap.appendChild(svg);
        }

        draw();
        var rt;
        window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(draw, 150); });
    }

    /* ── Holly by the name ── */
    function holly() {
        var mark = document.querySelector('.logo-mark');
        if (!mark) return;
        var s = el('svg', { 'class': 'xmas-holly', viewBox: '0 0 28 20', width: 24, height: 17, 'aria-hidden': 'true', focusable: 'false' });
        s.appendChild(el('path', { d: 'M13,11 C10,9 7,10 4,7 C6,7 6,5 5,3 C8,5 9,4 10,2 C11,5 12,7 13,11 Z', fill: '#2E5944' }));
        s.appendChild(el('path', { d: 'M15,11 C18,9 21,10 24,7 C22,7 22,5 23,3 C20,5 19,4 18,2 C17,5 16,7 15,11 Z', fill: '#3C6E55' }));
        s.appendChild(el('circle', { cx: 12, cy: 13.5, r: 2.6, fill: '#B5392B' }));
        s.appendChild(el('circle', { cx: 16.5, cy: 13.8, r: 2.6, fill: '#B5392B' }));
        s.appendChild(el('circle', { cx: 14.2, cy: 16.8, r: 2.6, fill: '#8A2818' }));
        mark.appendChild(s);
    }

    /* ── Snow behind the text ── */
    function snow() {
        if (still) return;
        var c = document.createElement('canvas');
        c.className = 'xmas-snow';
        c.setAttribute('aria-hidden', 'true');
        document.body.appendChild(c);
        var x = c.getContext('2d'), W, H, dpr = Math.min(2, window.devicePixelRatio || 1), flakes = [];

        function size() {
            W = window.innerWidth; H = window.innerHeight;
            c.width = W * dpr; c.height = H * dpr;
            x.setTransform(dpr, 0, 0, dpr, 0, 0);
            var want = W < 640 ? 28 : 60;
            while (flakes.length < want) flakes.push(make(true));
            flakes.length = want;
        }
        function make(anywhere) {
            return {
                x: Math.random() * W, y: anywhere ? Math.random() * H : -10,
                r: 1.2 + Math.random() * 2.6, v: 0.25 + Math.random() * 0.5,
                ph: Math.random() * 6.28, a: 0.25 + Math.random() * 0.35, star: Math.random() < 0.3
            };
        }
        function star(f) {
            x.beginPath();
            for (var k = 0; k < 3; k++) {
                var ang = f.ph + k * Math.PI / 3, dx = Math.cos(ang) * f.r * 1.8, dy = Math.sin(ang) * f.r * 1.8;
                x.moveTo(f.x - dx, f.y - dy); x.lineTo(f.x + dx, f.y + dy);
            }
            x.stroke();
        }
        var last = 0;
        function frame(ts) {
            var dt = Math.min(50, ts - (last || ts)) / 16.7; last = ts;
            x.clearRect(0, 0, W, H);
            x.lineWidth = 0.9;
            for (var i = 0; i < flakes.length; i++) {
                var f = flakes[i];
                f.y += f.v * dt; f.ph += 0.01 * dt; f.x += Math.sin(f.ph) * 0.3 * dt;
                if (f.y > H + 10) { flakes[i] = make(false); continue; }
                x.globalAlpha = f.a;
                x.fillStyle = x.strokeStyle = '#5B7A99';
                if (f.star) star(f); else { x.beginPath(); x.arc(f.x, f.y, f.r, 0, 6.283); x.fill(); }
            }
            requestAnimationFrame(frame);
        }
        size();
        window.addEventListener('resize', size);
        requestAnimationFrame(frame);
    }

    function mount() {
        document.documentElement.classList.add('is-xmas');
        var header = document.querySelector('.header');
        if (header) lights(header);
        holly();
        snow();
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
    else mount();
})();
