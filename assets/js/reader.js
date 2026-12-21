/* Central Bank of Egypt — External Position of the Egyptian Economy
   A page-turning reader. Pages mirror the printed report, one for one.
   Mechanics follow the reference viewer; the pages are live HTML. */

(function () {
    'use strict';

    var TOTAL = 20;
    var MOBILE = 900;
    var NARR = { 4: ['p04'], 8: ['p08'], 9: ['p09'], 10: ['p10'], 13: ['p13'], 14: ['p14'] };

    /* ---------------- motion: the page's own picture, moving ----------------
       Each entry is a rectangle of the printed page, cut from that page image
       itself at full resolution and laid back over the same rectangle, so at
       rest the cutout and the page are the same pixels. r = [x, y, w, h] in
       pixels of the 1241x1800 page image. */
    var PW = 1274, PH = 1801;
    var MOTION = {
        /* a photograph keeps every pixel the page prints: the window is the picture's
           own rectangle and the copy is cut from the page itself, so at rest it is the
           page, and the move inside it is light crossing the surface, not a zoom.
           A zoom would have to take something off the picture, and nothing may go. */
        8:  [{ k: 'photo', mode: 'push', src: 'motion/m-p08-a.png', r: [0, 181, 1274, 692],
               push: 1, drift: [0, 0], dur: 6200, delay: 120, shimmer: 1 }],
        9:  [{ k: 'photo', mode: 'push', src: 'motion/m-p09-a.png', r: [0, 181, 1152, 692],
               push: 1, drift: [0, 0], dur: 6200, delay: 120, shimmer: 1 }],
        10: [{ k: 'photo', mode: 'push', src: 'motion/m-p10-a.png', r: [289, 1151, 985, 469],
               push: 1, drift: [0, 0], dur: 6200, delay: 120, shimmer: 1 }],
        /* a chart arrives whole and oversized, then comes down into its place; the
           copy is the page's own chart at three times the page's resolution, and at
           scale 1 it is the page's own pixels, so the hand-back is invisible */
        13: [
            { k: 'zoom', big: 'motion/b-p13.jpg', src: 'motion/m-p13-a.png', r: [116, 920, 502, 374],
              from: 2.05, dur: 2600, delay: 100, shimmer: 1 },
            /* then the bars, left to right, positive up from zero and negative down from it;
               each cover carries the page's own paper, gridlines and the printed line, so the
               line never moves while the bars grow behind it */
            { k: 'bar', dir: 'down', src: 'motion/bars-p13-01.png', r: [189, 1111, 12, 20], dur: 380, delay: 2850 },
            { k: 'bar', dir: 'up', src: 'motion/bars-p13-02.png', r: [218, 1066, 11, 45], dur: 380, delay: 3150 },
            { k: 'bar', dir: 'down', src: 'motion/bars-p13-03.png', r: [229, 1111, 15, 48], dur: 380, delay: 3450 },
            { k: 'bar', dir: 'up', src: 'motion/bars-p13-04.png', r: [259, 1031, 10, 80], dur: 380, delay: 3750 },
            { k: 'bar', dir: 'down', src: 'motion/bars-p13-05.png', r: [268, 1111, 13, 52], dur: 380, delay: 4050 },
            { k: 'bar', dir: 'up', src: 'motion/bars-p13-06.png', r: [299, 1042, 11, 69], dur: 380, delay: 4350 },
            { k: 'bar', dir: 'down', src: 'motion/bars-p13-07.png', r: [310, 1111, 12, 26], dur: 380, delay: 4650 },
            { k: 'bar', dir: 'up', src: 'motion/bars-p13-08.png', r: [339, 1085, 11, 26], dur: 380, delay: 4950 },
            { k: 'bar', dir: 'down', src: 'motion/bars-p13-09.png', r: [350, 1111, 12, 42], dur: 380, delay: 5250 },
            { k: 'bar', dir: 'up', src: 'motion/bars-p13-10.png', r: [379, 1076, 11, 35], dur: 380, delay: 5550 },
            { k: 'bar', dir: 'up', src: 'motion/bars-p13-11.png', r: [460, 1094, 11, 17], dur: 380, delay: 5850 },
            { k: 'bar', dir: 'down', src: 'motion/bars-p13-12.png', r: [471, 1111, 12, 16], dur: 380, delay: 6150 },
            { k: 'bar', dir: 'down', src: 'motion/bars-p13-13.png', r: [513, 1111, 10, 23], dur: 380, delay: 6450 },
            { k: 'bar', dir: 'up', src: 'motion/bars-p13-14.png', r: [541, 1064, 11, 47], dur: 380, delay: 6750 },
            { k: 'bar', dir: 'down', src: 'motion/bars-p13-15.png', r: [551, 1111, 12, 44], dur: 380, delay: 7050 },
            { k: 'bar', dir: 'up', src: 'motion/bars-p13-16.png', r: [581, 1088, 11, 23], dur: 380, delay: 7350 },
            { k: 'bar', dir: 'down', src: 'motion/bars-p13-17.png', r: [592, 1111, 12, 36], dur: 380, delay: 7650 }
        ],
        /* Figure 4: each bar rises from the baseline to its own value, left to right.
           the cover is a slice of the page's own empty plot beside the bar, so an
           unrisen bar leaves the chart's own gridlines, never a white patch */
        19: [
            { k: 'bar', src: 'motion/bars-p19-1.png', r: [387, 1429, 90, 154], dur: 620, delay: 260 },
            { k: 'bar', src: 'motion/bars-p19-2.png', r: [556, 1415, 90, 168], dur: 620, delay: 900 },
            { k: 'bar', src: 'motion/bars-p19-3.png', r: [725, 1407, 90, 176], dur: 620, delay: 1540 },
            { k: 'bar', src: 'motion/bars-p19-4.png', r: [894, 1378, 91, 205], dur: 620, delay: 2180 }
        ],
        16: [
            { k: 'spin', dir: 1, src: 'motion/spin-p16-01-disc.png', r: [212, 601, 152, 152], dur: 760, delay: 200 },
            { k: 'spin', dir: -1, src: 'motion/spin-p16-01-ring.png', r: [212, 853, 152, 152], dur: 760, delay: 200 },
            { k: 'spin', dir: 1, src: 'motion/spin-p16-02-disc.png', r: [440, 601, 152, 152], dur: 760, delay: 460 },
            { k: 'spin', dir: -1, src: 'motion/spin-p16-02-ring.png', r: [440, 853, 152, 152], dur: 760, delay: 460 },
            { k: 'spin', dir: 1, src: 'motion/spin-p16-03-disc.png', r: [672, 601, 152, 152], dur: 760, delay: 720 },
            { k: 'spin', dir: -1, src: 'motion/spin-p16-03-ring.png', r: [672, 853, 152, 152], dur: 760, delay: 720 },
            { k: 'spin', dir: 1, src: 'motion/spin-p16-04-disc.png', r: [902, 601, 152, 152], dur: 760, delay: 980 },
            { k: 'spin', dir: -1, src: 'motion/spin-p16-04-ring.png', r: [902, 853, 152, 152], dur: 760, delay: 980 },
            { k: 'spin', dir: 1, src: 'motion/spin-p16-05-disc.png', r: [179, 1243, 144, 144], dur: 760, delay: 1440 },
            { k: 'spin', dir: -1, src: 'motion/spin-p16-05-ring.png', r: [179, 1462, 144, 144], dur: 760, delay: 1440 },
            { k: 'spin', dir: 1, src: 'motion/spin-p16-06-disc.png', r: [374, 1243, 144, 144], dur: 760, delay: 1700 },
            { k: 'spin', dir: -1, src: 'motion/spin-p16-06-ring.png', r: [374, 1460, 144, 144], dur: 760, delay: 1700 },
            { k: 'spin', dir: 1, src: 'motion/spin-p16-07-disc.png', r: [568, 1243, 144, 144], dur: 760, delay: 1960 },
            { k: 'spin', dir: -1, src: 'motion/spin-p16-07-ring.png', r: [568, 1460, 144, 144], dur: 760, delay: 1960 },
            { k: 'spin', dir: 1, src: 'motion/spin-p16-08-disc.png', r: [764, 1243, 144, 144], dur: 760, delay: 2220 },
            { k: 'spin', dir: -1, src: 'motion/spin-p16-08-ring.png', r: [764, 1461, 144, 144], dur: 760, delay: 2220 },
            { k: 'spin', dir: 1, src: 'motion/spin-p16-09-disc.png', r: [958, 1243, 144, 144], dur: 760, delay: 2480 },
            { k: 'spin', dir: -1, src: 'motion/spin-p16-09-ring.png', r: [958, 1462, 144, 144], dur: 760, delay: 2480 }
        ]
    };
    var MT_REPEAT = 20000;
    var MT_BLEED = 2;
    var MT_Q = new URLSearchParams(location.search);
    var MT_FREEZE = MT_Q.has('mt') ? Math.max(0, Math.min(1, parseFloat(MT_Q.get('mt')) || 0)) : null;
    var mtAnims = [], mtTimer = null, mtSig = '', mtSlow = {};
    var mtTempo = 1, mtRepeatMul = 1;
    var mtReduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    var book = document.getElementById('book');
    var stage = document.getElementById('stage');
    var pl = document.getElementById('pl');
    var pr = document.getElementById('pr');
    var counter = document.getElementById('counter');
    var progress = document.getElementById('progress');
    var navL = document.getElementById('navL');
    var navR = document.getElementById('navR');
    var btnPrev = document.getElementById('prev');
    var btnNext = document.getElementById('next');
    var crL = document.getElementById('crL'), crR = document.getElementById('crR');
    var voice = document.getElementById('voice');
    var music = document.getElementById('music');
    var paper = document.getElementById('paper');
    var paperBack = document.getElementById('paper-back');
    var volN = document.getElementById('vol-narr');
    var volM = document.getElementById('vol-music');
    var volNVal = document.getElementById('vol-narr-val');
    var volMVal = document.getElementById('vol-music-val');
    var volNm = document.getElementById('vol-narr-m');
    var volMm = document.getElementById('vol-music-m');
    /* no track is wired in yet, so the music control stays out of sight and nothing
       plays; the element, the volume and the ducking stay ready for a chosen track */
    var musicGroup = document.getElementById('volMusicGroup');
    function hasTrack() { return !!(music && music.getAttribute('src')); }
    if (musicGroup && !hasTrack()) musicGroup.hidden = true;

    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var TURN = reduced ? 0.12 : 0.95;
    var T_SWAP = reduced ? 60 : 470;
    var T_END = reduced ? 150 : 980;

    var pagesHtml = [];
    var s = 0;                 // spread index, desktop
    var mv = 1;                // page number, phone
    var M = false;             // phone mode
    var busy = false;
    var muted = false;
    var narrMuted = false, musicMuted = false, narrLevel = 100, musicLevel = 30;
    var musicOn = false;

    var narrState = 'idle';    // idle | playing | paused
    var nPage = 0, nPart = 0;

    /* ---------------- page geometry ---------------- */

    var Lv = function (k) { return 2 * k; };          // left page of spread k
    var Rv = function (k) { return 2 * k + 1; };      // right page of spread k
    var spreadOf = function (v) { return Math.floor(v / 2); };
    var LAST = Math.floor(TOTAL / 2);                 // spread index of the last opening

    function valid(v) { return v >= 1 && v <= TOTAL ? v : 0; }

    /* ---------------- page nodes ---------------- */

    function pageSrc(n) { return 'pages-img/p' + (n < 10 ? '0' : '') + n + '.jpg'; }

    function makePage(n) {
        var d = document.createElement('div');
        d.className = 'pg';
        d.dataset.n = String(n);
        if (!(n >= 1 && n <= TOTAL)) { d.classList.add('none'); return d; }
        var sheetEl = document.createElement('div');
        sheetEl.className = 'p-sheet';
        var img = document.createElement('img');
        img.className = 'page-img';
        img.src = pageSrc(n);
        img.alt = 'Page ' + n + ' of the report';
        img.draggable = false;
        sheetEl.appendChild(img);
        var pageEl = document.createElement('div');
        pageEl.className = 'page page--img';
        pageEl.appendChild(sheetEl);
        var ml = buildMotionLayer(n);
        if (ml) sheetEl.appendChild(ml);
        d.appendChild(pageEl);
        return d;
    }

    function bindHotspots(node) {
        node.querySelectorAll('[data-goto]').forEach(function (el) {
            el.addEventListener('click', function (ev) {
                ev.preventDefault();
                ev.stopPropagation();
                goV(parseInt(el.dataset.goto, 10) + 1);
            });
            el.addEventListener('keydown', function (ev) {
                if (ev.key === 'Enter' || ev.key === ' ') {
                    ev.preventDefault();
                    ev.stopPropagation();
                    goV(parseInt(el.dataset.goto, 10) + 1);
                }
            });
        });
        var begin = node.querySelector('#begin');
        if (begin) {
            begin.addEventListener('click', function (ev) {
                ev.preventDefault();
                ev.stopPropagation();
                startSound();
                goV(4);
            });
        }
    }

    /* Every page is laid out once in a fixed design box the width of the
       printed page, then scaled to the leaf, so the type is the same size on
       every page. A page that carries more than the printed page holds keeps
       its type and scrolls inside the leaf. */
    var DESIGN_W = 595, DESIGN_H = 842;   // the printed page, in points
    var PAGE_AR = 1801 / 1274;          /* the rendered page's own proportions: nothing is stretched */
    function designW() { return M ? 500 : 595; }
    function designH() { return Math.round(designW() * PAGE_AR); }

    function fitPage(pgEl) {
        var pageEl = pgEl.querySelector('.page');
        if (!pageEl) return;
        var sheetEl = pageEl.querySelector('.p-sheet');
        if (!sheetEl) return;
        var w = pageEl.clientWidth, h = pageEl.clientHeight;
        if (!w || !h) return;
        sheetEl.style.width = designW() + 'px';
        sheetEl.style.height = designH() + 'px';
        /* the leaf fits the box it is given: never wider and never taller than the space */
        var z = Math.min(w / designW(), h / designH());
        sheetEl.style.zoom = z;
        sheetEl.dataset.baseZoom = String(z);

        var body = pageEl.querySelector('.p-body');
        var more = !!body && body.scrollHeight > body.clientHeight + 2;
        pageEl.classList.toggle('has-more', more);
        var tag = pageEl.querySelector('.p-more');
        if (more && !tag) {
            tag = document.createElement('div');
            tag.className = 'p-more';
            tag.textContent = 'More below \u2193';
            pageEl.appendChild(tag);
            body.addEventListener('scroll', function () {
                var end = body.scrollTop + body.clientHeight >= body.scrollHeight - 4;
                tag.style.display = end ? 'none' : '';
            });
        } else if (!more && tag) {
            tag.remove();
        }
    }

    function fitNode(node) { node.querySelectorAll('.pg').forEach(fitPage); }

    function watchImages(pgEl) {
        pgEl.querySelectorAll('img').forEach(function (img) {
            if (img.complete) return;
            img.addEventListener('load', function () { fitPage(pgEl); }, { once: true });
        });
    }

    /* ---------------- sizing ---------------- */

    function sideMargin(W) {
        /* the strip you press on to turn the page, on each side of the book */
        /* the strip you press on to turn the page, and on a wide screen the room the
           two side panels and the round arrows need beside the book */
        if (M) return Math.max(30, Math.min(48, Math.round(W * 0.085)));
        if (W < 1180) return Math.max(96, Math.min(190, Math.round(W * 0.11)));
        return Math.max(280, Math.min(330, Math.round(W * 0.23)));
    }

    function sizeBook() {
        var side = sideMargin(stage.clientWidth);
        var padH = M ? 14 : 26;
        var availW = stage.clientWidth - side * 2;
        var availH = stage.clientHeight - padH;
        var ratio = 1274 / 1801;                      // the page image's own shape
        var w, h;
        if (M) {
            w = Math.min(availW, 640);
            h = w / ratio;
            if (h > availH) { h = availH; w = h * ratio; }
        } else {
            h = availH;
            w = h * ratio;
            if (w * 2 > availW) { w = availW / 2; h = w / ratio; }
        }
        w = Math.floor(w); h = Math.floor(h);
        document.documentElement.style.setProperty('--pw', w + 'px');
        document.documentElement.style.setProperty('--ph', h + 'px');
        book.style.width = (M ? w : w * 2) + 'px';
        book.style.height = h + 'px';
    }

    function refitSlots() {
        pl.querySelectorAll('.pg').forEach(fitPage);
        pr.querySelectorAll('.pg').forEach(fitPage);
        book.querySelectorAll('.leaf .pg').forEach(fitPage);
    }

    /* ---------------- render ---------------- */

    /* ---------------- motion layer ---------------- */

    function mtPct(v, total) { return (v / total * 100) + '%'; }

    function buildMotionLayer(n) {
        var els = MOTION[n];
        if (!els || mtReduced) return null;
        var layer = document.createElement('div');
        layer.className = 'mt-layer';
        els.forEach(function (e, i) {
            if (e.k === 'gauge') {
                /* the gauge draws a new gold mark on top of the printed arc; nothing
                   is ever taken away, so the page is never emptier than it prints */
                var tr = document.createElement('div');
                tr.className = 'mt-el mt-trace';
                tr.dataset.mi = String(i);
                tr.style.left = mtPct(e.r[0], PW);
                tr.style.top = mtPct(e.r[1], PH);
                tr.style.width = mtPct(e.r[2], PW);
                tr.style.height = mtPct(e.r[3], PH);
                tr.style.opacity = '0';
                var ti = document.createElement('img');
                ti.src = e.trace;
                ti.alt = '';
                ti.draggable = false;
                tr.appendChild(ti);
                layer.appendChild(tr);
                return;
            }
            if (e.k === 'spin') {
                /* a disc or a ring turning about its own centre; the ring's centre is
                   masked out so the number inside it never moves, and both land back
                   on a whole turn, so at rest nothing has changed */
                var sp = document.createElement('div');
                sp.className = 'mt-el mt-spin' + (e.src.indexOf('-ring') >= 0 ? ' mt-spin-ring' : '');
                sp.dataset.mi = String(i);
                sp.style.left = mtPct(e.r[0], PW);
                sp.style.top = mtPct(e.r[1], PH);
                sp.style.width = mtPct(e.r[2], PW);
                sp.style.height = mtPct(e.r[3], PH);
                sp.style.visibility = 'hidden';
                var sim = document.createElement('img');
                sim.src = e.src;
                sim.alt = '';
                sim.draggable = false;
                sp.appendChild(sim);
                layer.appendChild(sp);
                return;
            }
            if (e.k === 'bar') {
                /* a cover over one bar, carrying the page's own paper and gridlines;
                   it retreats upward from the baseline and stops on the bar's top edge */
                var bc = document.createElement('div');
                bc.className = 'mt-el mt-barcover';
                bc.dataset.mi = String(i);
                var bb = 2;
                bc.style.left = mtPct(e.r[0] - bb, PW);
                bc.style.top = mtPct(e.r[1] - bb, PH);
                bc.style.width = mtPct(e.r[2] + 2 * bb, PW);
                bc.style.height = mtPct(e.r[3] + 2 * bb, PH);
                bc.style.visibility = 'hidden';
                var bim = document.createElement('img');
                bim.src = e.src;
                bim.alt = '';
                bim.draggable = false;
                bc.appendChild(bim);
                layer.appendChild(bc);
                return;
            }
            if (e.k === 'paint') {
                /* the chart block is covered with the page's own paper; the cover then
                   retreats left to right and the page's own chart comes out from under it.
                   Nothing is copied, so nothing can disagree with the page. */
                var pp = document.createElement('div');
                pp.className = 'mt-el mt-paper';
                pp.dataset.mi = String(i);
                pp.style.left = mtPct(e.r[0] - 3, PW);
                pp.style.top = mtPct(e.r[1] - 3, PH);
                pp.style.width = mtPct(e.r[2] + 6, PW);
                pp.style.height = mtPct(e.r[3] + 6, PH);
                pp.style.visibility = 'hidden';
                layer.appendChild(pp);
                return;
            }
            if (e.k === 'photo' && e.mode === 'push') {
                /* the window is the picture's own edge, with no patch under it: nothing
                   ever leaves the picture, so nothing has to be hidden */
                var win = document.createElement('div');
                win.className = 'mt-el mt-photo mt-push';
                win.dataset.mi = String(i);
                win.style.left = mtPct(e.r[0], PW);
                win.style.top = mtPct(e.r[1], PH);
                win.style.width = mtPct(e.r[2], PW);
                win.style.height = mtPct(e.r[3], PH);
                var pim = document.createElement('img');
                pim.src = e.big || e.src;
                pim.alt = '';
                pim.draggable = false;
                win.appendChild(pim);
                win.__img = pim;
                if (e.shimmer) {
                    var psh = document.createElement('div');
                    psh.className = 'mt-shimmer';
                    win.appendChild(psh);
                    win.__shim = psh;
                }
                layer.appendChild(win);
                return;
            }
            if (e.k === 'zoom') {
                var zw = document.createElement('div');
                zw.className = 'mt-el mt-zoom';
                zw.dataset.mi = String(i);
                zw.style.left = mtPct(e.r[0], PW);
                zw.style.top = mtPct(e.r[1], PH);
                zw.style.width = mtPct(e.r[2], PW);
                zw.style.height = mtPct(e.r[3], PH);
                zw.style.transformOrigin = '50% 50%';
                var zim = document.createElement('img');
                zim.src = e.big || e.src;
                zim.alt = '';
                zim.draggable = false;
                zw.appendChild(zim);
                if (e.shimmer) {
                    var zclip = document.createElement('div');
                    zclip.className = 'mt-shimclip';
                    var zsh = document.createElement('div');
                    zsh.className = 'mt-shimmer';
                    zclip.appendChild(zsh);
                    zw.appendChild(zclip);
                    zw.__shim = zsh;
                }
                layer.appendChild(zw);
                return;
            }
            var patch = null;
            if (!e.nopatch) {
                patch = document.createElement('div');
                patch.className = 'mt-patch';
                if (e.patch) {
                    var pimg = document.createElement('img');
                    pimg.src = e.patch;
                    pimg.alt = '';
                    pimg.draggable = false;
                    patch.appendChild(pimg);
                } else {
                    patch.style.background = e.paper || '#fff';
                }
            }
            var el = document.createElement('div');
            el.className = 'mt-el mt-' + e.k;
            el.dataset.mi = String(i);
            if (patch) {
                patch.style.left = mtPct(e.r[0] - 2, PW);
                patch.style.top = mtPct(e.r[1] - 2, PH);
                patch.style.width = mtPct(e.r[2] + 4, PW);
                patch.style.height = mtPct(e.r[3] + 4, PH);
            }
            /* the cutout carries a two-pixel bleed so its own edge never lands on
               the picture's edge: the antialiased border falls on plain paper */
            var bx = Math.min(MT_BLEED, e.r[0]);
            var by = Math.min(MT_BLEED, e.r[1]);
            var bw = Math.min(MT_BLEED, PW - (e.r[0] + e.r[2]));
            var bh = Math.min(MT_BLEED, PH - (e.r[1] + e.r[3]));
            el.style.left = mtPct(e.r[0] - bx, PW);
            el.style.top = mtPct(e.r[1] - by, PH);
            el.style.width = mtPct(e.r[2] + bx + bw, PW);
            el.style.height = mtPct(e.r[3] + by + bh, PH);
            var img = document.createElement('img');
            img.src = e.src;
            img.alt = '';
            img.draggable = false;
            el.appendChild(img);
            if (e.k === 'chart' || e.k === 'gauge') {
                var sh = document.createElement('div');
                sh.className = 'mt-sheen';
                el.appendChild(sh);
            }
            if (e.k === 'chart' || e.k === 'gauge') {
                /* the leading edge of the reveal: the same cutout, brighter, moving
                   with the mask. the drawn copy is pixel-identical to the page, so
                   the reveal itself is invisible; this edge is what you see move */
                var tip = document.createElement('div');
                tip.className = 'mt-tip';
                tip.style.left = el.style.left;
                tip.style.top = el.style.top;
                tip.style.width = el.style.width;
                tip.style.height = el.style.height;
                var timg = document.createElement('img');
                timg.src = e.src;
                timg.alt = '';
                timg.draggable = false;
                tip.appendChild(timg);
                el.__tip = tip;
            }
            if (patch) layer.appendChild(patch);
            layer.appendChild(el);
            if (el.__tip) layer.appendChild(el.__tip);
        });
        return layer;
    }


    /* a ring sweeping open from twelve o'clock: an annular sector expressed in
       percentages of the cutout's own box, so it holds at every page size */
    function mtSweep(p) {
        var STEPS = 22, R = 48.5, r = 33.5;
        var from = -90, to = -90 + 360 * p;
        var pts = [];
        for (var i = 0; i <= STEPS; i++) {
            var a = (from + (to - from) * i / STEPS) * Math.PI / 180;
            pts.push((50 + R * Math.cos(a)).toFixed(2) + '% ' + (50 + R * Math.sin(a)).toFixed(2) + '%');
        }
        for (var j = STEPS; j >= 0; j--) {
            var b = (from + (to - from) * j / STEPS) * Math.PI / 180;
            pts.push((50 + r * Math.cos(b)).toFixed(2) + '% ' + (50 + r * Math.sin(b)).toFixed(2) + '%');
        }
        return 'polygon(' + pts.join(', ') + ')';
    }

    /* a band of the same ring between two fractions of the sweep, so the reveal's
       leading edge can travel while the mask it belongs to does the same */
    function mtBand(a0, a1) {
        var STEPS = 22, R = 48.5, r = 33.5;
        var f0 = -90 + 360 * a0, f1 = -90 + 360 * a1;
        var pts = [];
        for (var i = 0; i <= STEPS; i++) {
            var a = (f0 + (f1 - f0) * i / STEPS) * Math.PI / 180;
            pts.push((50 + R * Math.cos(a)).toFixed(2) + '% ' + (50 + R * Math.sin(a)).toFixed(2) + '%');
        }
        for (var j = STEPS; j >= 0; j--) {
            var b = (f0 + (f1 - f0) * j / STEPS) * Math.PI / 180;
            pts.push((50 + r * Math.cos(b)).toFixed(2) + '% ' + (50 + r * Math.sin(b)).toFixed(2) + '%');
        }
        return 'polygon(' + pts.join(', ') + ')';
    }

    /* pages whose artwork runs to the trim: a cutout has no paper margin to hide a
       seam, so the page itself breathes - the whole sheet scales a little and comes
       back, clipped by the page, so at rest it is exactly the printed page */
    /* peak scale per page, decided from the page's own border: where the 2% band at the
       trim is solid artwork the breath can be 3.2%, where that band is paper with print
       near it (pages 3, 11, 15) the breath is 1.5% so nothing printed is cropped */
    var MT_FULL = { 1: 1.032, 3: 1.015, 5: 1.032, 11: 1.015, 12: 1.032, 15: 1.015, 17: 1.032, 14: 1.015 };

    function mtFullBleed(slot, phone, n) {
        var sheet = slot.querySelector('.p-sheet');
        if (!sheet) return null;
        var full = MT_FULL[n] || 1.032;
        var peak = phone ? 1 + (full - 1) * 0.45 : full;
        var dur = phone ? 9000 : 12000;
        sheet.style.transformOrigin = '50% 50%';
        var a = sheet.animate([
            { transform: 'scale(1)' },
            { transform: 'scale(' + peak + ')', offset: 0.55 },
            { transform: 'scale(1)' }
        ], { duration: dur, easing: 'cubic-bezier(.3,.05,.3,1)' });
        a.onfinish = function () {
            sheet.style.transform = 'none';
            try { a.cancel(); } catch (err) {}
        };
        return a;
    }

    function stopMotion() {
        mtAnims.forEach(function (a) { try { a.cancel(); } catch (err) {} });
        mtAnims = [];
        if (mtTimer) { clearInterval(mtTimer); mtTimer = null; }
        mtSig = '';
    }

    /* the paper patch that hides the printed artwork comes up under a short fade:
       sweeping from zero would otherwise erase the printed ring in one frame */
    function mtPatchFade(el, ms) {
        var patch = el.previousElementSibling;
        if (!patch || patch.className.indexOf('mt-patch') < 0) return null;
        var a = patch.animate([{ opacity: 0 }, { opacity: 1 }],
            { duration: ms, easing: 'linear', fill: 'both' });
        a.onfinish = function () {
            patch.style.opacity = '';
            try { a.cancel(); } catch (err) {}
        };
        return a;
    }

    function mtEnter(el, e, phone) {
        var f = phone ? 0.6 : 1;
        var a;
        if (el.parentNode) el.parentNode.classList.add('mt-on');
        el.__extra = [];
        if (e.k === 'spin') {
            el.style.visibility = 'visible';
            var sa = el.animate([
                { transform: 'rotate(0deg)' },
                { transform: 'rotate(' + (e.dir * 360) + 'deg)' }
            ], { duration: Math.round(e.dur * mtTempo), delay: e.delay, easing: 'cubic-bezier(.34,.06,.24,1)', fill: 'both' });
            sa.onfinish = function () {
                el.style.transform = 'none';
                el.style.visibility = 'hidden';
                if (el.parentNode) el.parentNode.classList.remove('mt-on');
                try { sa.cancel(); } catch (err) {}
            };
            return sa;
        }
        if (e.k === 'bar') {
            el.style.visibility = 'visible';
            var bca = el.animate([
                { clipPath: 'inset(0% 0% 0% 0%)' },
                { clipPath: e.dir === 'down' ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)' }
            ], { duration: Math.round(e.dur * mtTempo), delay: e.delay, easing: 'cubic-bezier(.28,.72,.24,1)', fill: 'both' });
            bca.onfinish = function () {
                el.style.clipPath = 'none';
                el.style.visibility = 'hidden';
                if (el.parentNode) el.parentNode.classList.remove('mt-on');
                try { bca.cancel(); } catch (err) {}
            };
            return bca;
        }
        if (e.k === 'paint') {
            el.style.visibility = 'visible';
            var pa = el.animate([
                { clipPath: 'inset(0% 0% 0% 0%)' },
                { clipPath: 'inset(0% 0% 0% 100%)' }
            ], { duration: Math.round(e.dur * mtTempo), delay: e.delay, easing: 'cubic-bezier(.35,.1,.3,1)', fill: 'both' });
            pa.onfinish = function () {
                el.style.clipPath = 'none';
                el.style.visibility = 'hidden';
                if (el.parentNode) el.parentNode.classList.remove('mt-on');
                try { pa.cancel(); } catch (err) {}
            };
            return pa;
        }
        if (e.k === 'photo' && e.mode === 'push') {
            var img = el.__img;
            var pd = Math.round(e.dur * mtTempo);
            var pa2 = img.animate([
                { transform: 'translate(0%, 0%) scale(1)', offset: 0 },
                { transform: 'translate(' + (e.drift[0] * f) + '%, ' + (e.drift[1] * f) + '%) scale(' + (1 + (e.push - 1) * f) + ')', offset: 0.56 },
                { transform: 'translate(0%, 0%) scale(1)', offset: 1 }
            ], { duration: pd, delay: e.delay, easing: 'cubic-bezier(.32,.06,.3,1)', fill: 'both' });
            if (el.__shim) el.__extra.push(el.__shim.animate([
                { transform: 'translateX(-130%) skewX(-10deg)', opacity: 0, offset: 0 },
                { opacity: 1, offset: 0.1 },
                { transform: 'translateX(215%) skewX(-10deg)', opacity: 1, offset: 0.5 },
                { transform: 'translateX(-130%) skewX(-10deg)', opacity: 0, offset: 1 }
            ], { duration: pd, delay: e.delay, easing: 'ease-in-out', fill: 'both' }));
            pa2.onfinish = function () {
                img.style.transform = 'none';
                (el.__extra || []).forEach(function (x) { try { x.cancel(); } catch (err) {} });
                if (el.parentNode) el.parentNode.classList.remove('mt-on');
                try { pa2.cancel(); } catch (err) {}
            };
            return pa2;
        }
        if (e.k === 'zoom') {
            var zd = Math.round(e.dur * mtTempo);
            /* it hangs large for a beat, then comes down and settles; the last stretch
               is the hand-back to the page's own chart, invisible because at scale 1
               the copy and the page are the same pixels */
            var za = el.animate([
                { transform: 'scale(' + e.from + ')', opacity: 1, offset: 0 },
                { transform: 'scale(' + (e.from - (e.from - 1) * 0.04) + ')', opacity: 1, offset: 0.14 },
                { transform: 'scale(' + (1 + (e.from - 1) * 0.02) + ')', opacity: 1, offset: 0.8 },
                { transform: 'scale(1)', opacity: 0, offset: 1 }
            ], { duration: zd, delay: e.delay, easing: 'ease-in-out', fill: 'both' });
            if (el.__shim) el.__extra.push(el.__shim.animate([
                { transform: 'translateX(-130%) skewX(-10deg)', opacity: 0, offset: 0 },
                { opacity: 1, offset: 0.12 },
                { transform: 'translateX(215%) skewX(-10deg)', opacity: 1, offset: 0.55 },
                { transform: 'translateX(-130%) skewX(-10deg)', opacity: 0, offset: 1 }
            ], { duration: zd, delay: e.delay, easing: 'ease-in-out', fill: 'both' }));
            za.onfinish = function () {
                el.style.transform = 'none';
                el.style.opacity = '0';
                (el.__extra || []).forEach(function (x) { try { x.cancel(); } catch (err) {} });
                if (el.parentNode) el.parentNode.classList.remove('mt-on');
                try { za.cancel(); } catch (err) {}
            };
            return za;
        }
        if (e.k === 'photo') {
            var from = 'translate(' + (e.travel.x * f) + '%, ' + (e.travel.y * f) + '%) rotate(' +
                       (e.travel.rot * f) + 'deg) scale(' + (1 + (e.travel.sc - 1) * f) + ')';
            var shadowFrom = e.nopatch ? 'drop-shadow(0 0 0 rgba(0,0,0,0))' : 'drop-shadow(0 18px 34px rgba(30,22,8,.34))';
            a = el.animate([
                { transform: from, opacity: e.nopatch ? 1 : 0, filter: shadowFrom },
                { transform: 'translate(0%, 0%) rotate(0deg) scale(1)', opacity: 1, filter: 'drop-shadow(0 0 0 rgba(0,0,0,0))' }
            ], { duration: Math.round(e.dur * mtTempo), delay: e.delay, easing: 'cubic-bezier(.34,.12,.22,1)', fill: 'both' });
        } else if (e.k === 'gauge') {
            /* a gold mark grows along the printed arc from twelve o'clock, holds,
               then dissolves into the printed gold: at the end nothing is left on top */
            a = el.animate([
                { clipPath: mtSweep(0.001), opacity: 1, offset: 0 },
                { clipPath: mtSweep(0.5), opacity: 1, offset: 0.63 },
                { clipPath: mtSweep(0.5), opacity: 0, offset: 1 }
            ], { duration: Math.round(e.dur * mtTempo), delay: e.delay, easing: 'linear', fill: 'both' });
        } else {
            var kf2 = [{ clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)' }];
            var op2 = { duration: Math.round(e.dur * mtTempo), delay: e.delay, easing: 'cubic-bezier(.4,.1,.35,1)', fill: 'both' };
            a = el.animate(kf2, op2);
            var pt2 = el.previousElementSibling;
            if (pt2 && pt2.className.indexOf('mt-patch') >= 0) el.__extra.push(pt2.animate(kf2, op2));
            var tp2 = el.__tip;
            if (tp2) el.__extra.push(tp2.animate([
                { clipPath: 'inset(0% 80% 0% 0%)' },
                { clipPath: 'inset(0% 0% 0% 80%)' }
            ], op2));
        }
        a.onfinish = function () {
            el.style.transform = 'none';
            el.style.opacity = e.k === 'gauge' ? '0' : '1';
            el.style.filter = 'none';
            el.style.clipPath = 'none';
            (el.__extra || []).forEach(function (x) { try { x.cancel(); } catch (err) {} });
            if (el.__tip) el.__tip.style.clipPath = 'inset(0% 100% 0% 0%)';
            try { a.cancel(); } catch (err) {}
            if (el.parentNode) el.parentNode.classList.remove('mt-on');
        };
        return a;
    }

    function mtRepeat(el, e, phone) {
        var f = phone ? 0.6 : 1;
        /* the page-16 cells move by a 3% scale, so 16% of that is invisible on a
           150 px cell; they repeat at 55% of their entrance instead */
        var amp = e.nopatch ? 0.55 : 0.11, ampS = e.nopatch ? 0.55 : 0.16;
        if (e.k === 'paint') {
            /* the quiet repeat: cover it again, then let it out again, slower */
            if (el.parentNode) el.parentNode.classList.add('mt-on');
            el.style.visibility = 'visible';
            var a2 = el.animate([
                { clipPath: 'inset(0% 0% 0% 0%)' },
                { clipPath: 'inset(0% 0% 0% 100%)' }
            ], { duration: 5200, easing: 'cubic-bezier(.4,.1,.35,1)', fill: 'both' });
            a2.onfinish = function () {
                el.style.clipPath = 'none';
                el.style.visibility = 'hidden';
                if (el.parentNode) el.parentNode.classList.remove('mt-on');
                try { a2.cancel(); } catch (err) {}
            };
            return a2;
        }
        if (e.k === 'photo' && e.mode === 'push') {
            mtFade(el.parentNode, 5200);
            var ra = el.__img.animate([
                { transform: 'translate(0%, 0%) scale(1)' },
                { transform: 'translate(' + (e.drift[0] * 0.5 * f) + '%, ' + (e.drift[1] * 0.5 * f) + '%) scale(' + (1 + (e.push - 1) * 0.55 * f) + ')' },
                { transform: 'translate(0%, 0%) scale(1)' }
            ], { duration: 5200, easing: 'ease-in-out' });
            if (el.__shim) el.__extra.push(el.__shim.animate([
                { transform: 'translateX(-130%) skewX(-10deg)', opacity: 0, offset: 0 },
                { opacity: 1, offset: 0.15 },
                { transform: 'translateX(215%) skewX(-10deg)', opacity: 1, offset: 0.62 },
                { transform: 'translateX(-130%) skewX(-10deg)', opacity: 0, offset: 1 }
            ], { duration: 5200, easing: 'ease-in-out' }));
            return ra;
        }
        if (e.k === 'zoom') {
            mtFade(el.parentNode, 4600);
            var zr = el.animate([
                { transform: 'scale(1)' },
                { transform: 'scale(' + (1 + (e.from - 1) * 0.10) + ')' },
                { transform: 'scale(1)' }
            ], { duration: 4600, easing: 'ease-in-out' });
            if (el.__shim) el.__extra.push(el.__shim.animate([
                { transform: 'translateX(-130%) skewX(-10deg)', opacity: 0, offset: 0 },
                { opacity: 1, offset: 0.15 },
                { transform: 'translateX(215%) skewX(-10deg)', opacity: 1, offset: 0.62 },
                { transform: 'translateX(-130%) skewX(-10deg)', opacity: 0, offset: 1 }
            ], { duration: 4600, easing: 'ease-in-out' }));
            return zr;
        }
        if (e.k === 'photo') {
            mtFade(el.parentNode, 3800);
            var a = el.animate([
                { transform: 'translate(0%, 0%) rotate(0deg) scale(1)' },
                { transform: 'translate(' + (e.travel.x * amp * f) + '%, ' + (e.travel.y * amp * f) + '%) rotate(' +
                             (e.travel.rot * 0.12 * f) + 'deg) scale(' + (1 + (e.travel.sc - 1) * ampS) + ')' },
                { transform: 'translate(0%, 0%) rotate(0deg) scale(1)' }
            ], { duration: 3800, easing: 'ease-in-out' });
            return a;
        }
        var sh = el.querySelector('.mt-sheen');
        if (!sh) return null;
        mtFade(el.parentNode, 2400);
        var anim = sh.animate([
            { transform: 'translateX(-130%)', opacity: 0 },
            { opacity: 1, offset: 0.45 },
            { transform: 'translateX(130%)', opacity: 0 }
        ], { duration: 2400, easing: 'ease-in-out' });
        return anim;
    }

    /* the quiet repeat: the layer comes up and goes away under a soft fade, so the
       hand-back to the page's own pixels is never a snap */
    function mtFade(layer, dur) {
        if (!layer) return null;
        layer.classList.add('mt-on');
        var a = layer.animate([
            { opacity: 0 }, { opacity: 1, offset: 0.12 },
            { opacity: 1, offset: 0.88 }, { opacity: 0 }
        ], { duration: dur, easing: 'linear' });
        a.onfinish = function () {
            layer.classList.remove('mt-on');
            layer.style.opacity = '';
            try { a.cancel(); } catch (err) {}
        };
        return a;
    }

    function mtGuard(anims, nums, slots) {
        /* a device that cannot hold the frame budget gets less of the layer, never
           none of it: the entrance runs shorter and the quiet repeat comes round less
           often. Judged on the median frame interval after the first frames, so the
           slow frames of a page still loading do not count as a slow device.
           Capture passes ?mtguard=0 and skips this entirely. */
        if (MT_Q.get('mtguard') === '0') return;
        var t0 = performance.now(), last = 0, samples = [];
        function tick(t) {
            if (last) samples.push(t - last);
            last = t;
            if (t - t0 < 1400) { requestAnimationFrame(tick); return; }
            var s = samples.slice(Math.floor(samples.length * 0.3)).sort(function (a, b) { return a - b; });
            var med = s.length ? s[Math.floor(s.length / 2)] : 0;
            if (med > 30 && mtTempo === 1) {
                mtTempo = 0.55;
                mtRepeatMul = 1.8;
                anims.forEach(function (a) { try { a.updatePlaybackRate(1 / mtTempo); } catch (err) {} });
                mtStartTimer(slots, nums);
            }
        }
        requestAnimationFrame(tick);
    }

    function mtStartTimer(slots, nums) {
        if (mtTimer) { clearInterval(mtTimer); mtTimer = null; }
        mtTimer = setInterval(function () {
            if (document.hidden) return;
            nums.forEach(function (n, i) {
                var els = MOTION[n];
                if (!els) return;
                var layer = slots[i].querySelector('.mt-layer');
                if (!layer) return;
                var list = layer.querySelectorAll('.mt-el');
                els.forEach(function (e, j) {
                    if (M && j >= (e.k === 'gauge' ? 4 : 1)) return;
                    if (list[j]) mtRepeat(list[j], e, M);
                });
            });
        }, Math.round(MT_REPEAT * mtRepeatMul));
    }

    function mtFreeze(slots, nums) {
        nums.forEach(function (n, i) {
            var els = MOTION[n];
            if (!els || MT_FREEZE <= 0) return;
            var layer = slots[i].querySelector('.mt-layer');
            if (!layer) return;
            var list = layer.querySelectorAll('.mt-el');
            els.forEach(function (e, j) {
                var el = list[j];
                if (!el) return;
                if (MT_Q.has('mtone') && j > 0) return;
                var a = mtEnter(el, e, M);
                a.onfinish = null;
                a.pause();
                a.currentTime = e.delay + MT_FREEZE * e.dur;
                (el.__extra || []).forEach(function (x) {
                    x.pause();
                    x.currentTime = e.delay + MT_FREEZE * e.dur;
                });
            });
        });
    }

    function startMotion() {
        if (mtReduced) return;
        var slots = M ? [pr] : [pl, pr];
        var nums = slots.map(function (sl) {
            var pg = sl.querySelector('.pg');
            return pg ? (parseInt(pg.dataset.n, 10) || 0) : 0;
        });
        var sig = nums.join(',');
        if (MT_FREEZE !== null) { stopMotion(); mtSig = sig; mtFreeze(slots, nums); return; }
        /* debug: force the slow-device path, to check that it shortens the entrance
           and stretches the repeat instead of switching either of them off */
        if (MT_Q.get('mtguard') === 'slow') { mtTempo = 0.55; mtRepeatMul = 1.8; }
        if (sig === mtSig) return;
        stopMotion();
        mtSig = sig;
        if (MT_FREEZE !== null) { mtFreeze(slots, nums); return; }
        if (MT_Q.has('mtr')) {
            /* debug: hold the quiet repeat at a chosen fraction, for the frames */
            var frac = Math.max(0, Math.min(1, parseFloat(MT_Q.get('mtr')) || 0));
            nums.forEach(function (n, i) {
                var els = MOTION[n];
                if (!els) return;
                var layer = slots[i].querySelector('.mt-layer');
                if (!layer) return;
                var list = layer.querySelectorAll('.mt-el');
                els.forEach(function (e, j) {
                    if (M && j >= (e.k === 'gauge' ? 4 : 1)) return;
                    if (list[j]) mtRepeat(list[j], e, M);
                });
                layer.getAnimations({ subtree: true }).forEach(function (a) {
                    var d = 0;
                    try { d = a.effect.getTiming().duration; } catch (err) {}
                    a.pause();
                    a.currentTime = frac * d;
                });
            });
            return;
        }
        var running = [];
        nums.forEach(function (n, i) {
            var els = MOTION[n];
            if (!els || mtSlow[n]) return;
            var layer = slots[i].querySelector('.mt-layer');
            if (!layer) return;
            var list = layer.querySelectorAll('.mt-el');
            els.forEach(function (e, j) {
                if (M && j >= (e.k === 'gauge' ? 4 : 1)) return;   /* phone: fewer elements moving */
                if (MT_Q.has('mtone') && j > 0) return;
                if (list[j]) running.push(mtEnter(list[j], e, M));
            });
        });
        if (MT_Q.has('mtf')) {
            var ff = Math.max(0, Math.min(1, parseFloat(MT_Q.get('mtf')) || 0));
            nums.forEach(function (n, i) {
                if (!MT_FULL[n]) return;
                var fa = mtFullBleed(slots[i], M, n);
                if (fa) { fa.pause(); fa.currentTime = ff * fa.effect.getTiming().duration; }
            });
            return;
        }
        nums.forEach(function (n, i) {
            if (!MT_FULL[n] || mtSlow[n]) return;
            var fa = mtFullBleed(slots[i], M, n);
            if (fa) running.push(fa);
        });
        mtAnims = running;
        if (running.length) mtGuard(running, nums, slots);
        mtStartTimer(slots, nums);
    }

    function setSlot(slot, n) {
        slot.replaceChildren(makePage(n));
        slot.classList.toggle('is-empty', !(n >= 1 && n <= TOTAL));
        var pgEl = slot.firstElementChild;
        if (pgEl) { fitPage(pgEl); watchImages(pgEl); }
    }

    /* the white margin at the foot-right of each printed page, in image pixels of 1800 */
    var CURL = { 1: 2, 2: 221, 3: 2, 4: 222, 5: 1, 6: 2, 7: 2, 8: 226, 9: 239, 10: 181,
                 11: 181, 12: 1, 13: 271, 14: 1, 15: 2, 16: 2, 17: 1, 18: 208, 19: 237, 20: 2 };

    function curlSize(n, leafH) {
        var s = CURL[n] || 0;
        var px = (s / 1800) * leafH * 0.85;          /* stay inside the page's own white */
        var hi = M ? 34 : 50, lo = M ? 16 : 22;
        return Math.round(Math.max(lo, Math.min(hi, px)));
    }

    function sizeCorners() {
        if (!crL || !crR) return;
        var h = book.getBoundingClientRect().height;
        if (!h) return;
        var ln = M ? mv : valid(Lv(s)), rn = M ? mv : valid(Rv(s));
        var a = curlSize(ln, h), b = curlSize(rn, h);
        crL.style.width = crL.style.height = a + 'px';
        crR.style.width = crR.style.height = b + 'px';
    }

    function markNarr() {
        [pl, pr].forEach(function (slot) {
            var pg = slot.querySelector('.pg');
            var n = pg ? parseInt(pg.dataset.n, 10) : 0;
            slot.classList.toggle('narr-live', !!(n && NARR[n]));
        });
    }

    function render() {
        if (M) {
            setSlot(pr, valid(mv));
        } else {
            setSlot(pl, valid(Lv(s)));
            setSlot(pr, valid(Rv(s)));
        }
        book.classList.toggle('is-closed', !M && (s === 0 || !valid(Lv(s))));
        book.classList.toggle('is-end', !M && !valid(Rv(s)));
        ui();
        markNarr();
        startMotion();
        placeZones();
        sizeCorners();
        preload();
        clearTimeout(render.t1); clearTimeout(render.t2);
        render.t1 = setTimeout(refitSlots, 180);
        render.t2 = setTimeout(refitSlots, 700);
    }

    function preload() {
        var want = M ? [mv - 1, mv + 1] : [valid(Lv(s + 1)), valid(Rv(s + 1)), valid(Lv(s - 1)), valid(Rv(s - 1))];
        want.forEach(function (n) { if (n >= 1) { var i = new Image(); i.src = pageSrc(n); } });
    }

    function pageLabel(v) {
        return v >= 1 && v <= TOTAL ? String(v) : '';
    }

    function ui() {
        if (M) {
            counter.innerHTML = '<b>' + mv + '</b> / ' + TOTAL;
            progress.style.width = (mv / TOTAL * 100) + '%';
            btnPrev.disabled = mv <= 1;
            btnNext.disabled = mv >= TOTAL;
            narrUI();
            return;
        }
        var a = pageLabel(valid(Lv(s))), b = pageLabel(valid(Rv(s)));
        var label = a && b ? (a + '\u2013' + b) : (a || b);
        counter.innerHTML = '<b>' + label + '</b> / ' + TOTAL;
        progress.style.width = (Math.max(valid(Lv(s)), valid(Rv(s))) / TOTAL * 100) + '%';
        btnPrev.disabled = s <= 0;
        btnNext.disabled = s >= LAST;
        navL.disabled = s <= 0;
        navR.disabled = s >= LAST;
        narrUI();
    }

    /* ---------------- sound ---------------- */

    function playPaper(back) {
        /* one turn sound in both directions: the light, thin one */
        if (muted) return;
        var a = paperBack;
        try { a.currentTime = 0; a.volume = 0.75; a.play().catch(function () {}); } catch (e) {}
    }

    function applyVol() {
        voice.muted = muted;
        music.muted = muted;
        paper.muted = muted;
        paperBack.muted = muted;
        voice.volume = narrMuted ? 0 : (+volN.value) / 100;
        var base = musicMuted ? 0 : (+volM.value) / 100;
        music.volume = Math.max(0, Math.min(1, base * (narrState === 'playing' ? 0.3 : 1)));
    }

    function setMusic(on) {
        if (!hasTrack()) { musicOn = false; return; }
        musicOn = on;
        if (on) music.play().catch(function () {});
        else music.pause();
        applyVol();
    }

    function startSound() {
        muted = false;
        applyVol();
        setMusic(true);
    }

    function narrUI() { applyVol(); }

    function resetNarr(keepPlaying) {
        voice.pause();
        voice.removeAttribute('src');
        nPage = 0;
        narrState = 'idle';
        narrUI();
        if (keepPlaying) setTimeout(function () { narrateSpread(); }, T_END);
    }

    function pagesOfSpread() {
        if (M) return valid(mv) ? [mv] : [];
        return [valid(Lv(s)), valid(Rv(s))].filter(function (p) { return p > 0; });
    }

    function narrateSpread() {
        var ps = pagesOfSpread();
        for (var i = 0; i < ps.length; i++) if (NARR[ps[i]]) { playPage(ps[i]); return; }
    }

    function setNarrSrc(file) {
        voice.src = 'audio/' + file + '.mp3';
    }

    function playPage(p) {
        if (!NARR[p]) { narrState = 'idle'; narrUI(); return; }
        nPage = p;
        nPart = 0;
        setNarrSrc(NARR[p][0]);
        narrState = 'playing';
        narrUI();
        voice.play().catch(function () { narrState = 'paused'; narrUI(); });
    }

    voice.addEventListener('ended', function () {
        if (NARR[nPage] && nPart < NARR[nPage].length - 1) {
            nPart++;
            setNarrSrc(NARR[nPage][nPart]);
            voice.play().catch(function () {});
            return;
        }
        var ps = pagesOfSpread();
        var i = ps.indexOf(nPage);
        if (i >= 0 && i < ps.length - 1) {          // carry on to the other page of this spread
            for (var k = i + 1; k < ps.length; k++) if (NARR[ps[k]]) { playPage(ps[k]); return; }
        }
        narrState = 'idle';
        nPage = 0;
        narrUI();
    });

    function toggleNarr() {
        if (narrState === 'playing') { voice.pause(); narrState = 'paused'; narrUI(); }
        else if (narrState === 'paused' && voice.src) { narrState = 'playing'; narrUI(); voice.play().catch(function () {}); }
        else narrateSpread();
    }

    /* ---------------- turns ---------------- */

    function goV(v) { return M ? mgo(v) : go(spreadOf(v)); }

    function mgo(v) {
        v = Math.max(1, Math.min(TOTAL, v));
        if (busy || v === mv) return Promise.resolve();
        busy = true;
        stopMotion();
        zReset();
        resetNarr(false);
        playPaper(v < mv);
        book.style.opacity = '0';
        return new Promise(function (res) {
            setTimeout(function () {
                mv = v;
                render();
                book.style.opacity = '1';
                busy = false;
                if (!muted) narrateSpread();
                res();
            }, reduced ? 40 : 170);
        });
    }

    function go(ns) {
        if (M) return mgo(ns === 0 ? 1 : 2 * ns);
        if (busy || ns < 0 || ns > LAST || ns === s) return Promise.resolve();
        busy = true;
        stopMotion();
        zReset();
        var fwd = ns > s;
        /* a turn speaks the page it lands on: narration starts with the paper, not only if the old page was talking */
        resetNarr(false);

        var leaf = document.createElement('div');
        leaf.className = 'leaf ' + (fwd ? 'fwd' : 'bk');
        var front = document.createElement('div'); front.className = 'face';
        var back = document.createElement('div'); back.className = 'face back';

        if (fwd) {
            front.appendChild(makePage(valid(Rv(s))));
            back.appendChild(makePage(valid(Lv(ns))));
            setSlot(pr, valid(Rv(ns)));
        } else {
            front.appendChild(makePage(valid(Lv(s))));
            back.appendChild(makePage(valid(Rv(ns))));
            setSlot(pl, valid(Lv(ns)));
        }
        leaf.append(front, back);
        book.appendChild(leaf);
        fitNode(leaf);
        playPaper(!fwd);
        void leaf.offsetWidth;
        leaf.style.transform = fwd ? 'rotateY(-180deg)' : 'rotateY(180deg)';

        return new Promise(function (res) {
            setTimeout(function () {
                if (fwd) setSlot(pl, valid(Lv(ns)));
                else setSlot(pr, valid(Rv(ns)));
            }, T_SWAP);
            setTimeout(function () {
                leaf.remove();
                s = ns;
                busy = false;
                render();
                if (!muted) narrateSpread();
                res();
            }, T_END);
        });
    }

    /* drag: the leaf follows the pointer; past 90 degrees it completes */
    var drag = null;

    function dragStart(dir) {
        var ns = s + dir;
        if (ns < 0 || ns > LAST) return null;
        resetNarr(narrState === 'playing');
        var leaf = document.createElement('div');
        leaf.className = 'leaf ' + (dir > 0 ? 'fwd' : 'bk');
        leaf.style.transition = 'none';
        var front = document.createElement('div'); front.className = 'face';
        var back = document.createElement('div'); back.className = 'face back';
        if (dir > 0) {
            front.appendChild(makePage(valid(Rv(s))));
            back.appendChild(makePage(valid(Lv(ns))));
            setSlot(pr, valid(Rv(ns)));
        } else {
            front.appendChild(makePage(valid(Lv(s))));
            back.appendChild(makePage(valid(Rv(ns))));
            setSlot(pl, valid(Lv(ns)));
        }
        leaf.append(front, back);
        book.appendChild(leaf);
        fitNode(leaf);
        busy = true;
        return { dir: dir, ns: ns, leaf: leaf, th: 0, crossed: false };
    }

    function dragSet(d, th) {
        d.th = th;
        d.leaf.style.transform = 'rotateY(' + (d.dir > 0 ? -th : th) + 'deg)';
        var crossed = th > 90;
        if (crossed !== d.crossed) {
            d.crossed = crossed;
            if (d.dir > 0) setSlot(pl, valid(crossed ? Lv(d.ns) : Lv(s)));
            else setSlot(pr, valid(crossed ? Rv(d.ns) : Rv(s)));
        }
    }

    function dragEnd(d) {
        var done = d.th > 90;
        var rest = done ? (180 - d.th) : d.th;
        d.leaf.style.transition = 'transform ' + (reduced ? 0.1 : (rest / 180 * TURN + 0.15)).toFixed(2) + 's ease-out';
        d.leaf.style.transform = 'rotateY(' + (done ? (d.dir > 0 ? -180 : 180) : 0) + 'deg)';
        if (done) playPaper(d.dir < 0);
        setTimeout(function () {
            if (done) { setSlot(pl, valid(Lv(d.ns))); setSlot(pr, valid(Rv(d.ns))); s = d.ns; }
            else { setSlot(pl, valid(Lv(s))); setSlot(pr, valid(Rv(s))); }
            d.leaf.remove();
            busy = false;
            render();
        }, (reduced ? 120 : rest / 180 * TURN * 1000 + 180));
    }

    /* ---------------- phone zoom ---------------- */

    var Z = { z: 1, x: 0, y: 0 };
    var lastTap = 0, tapTimer = null;
    var pts = new Map(), pinch = null, panStart = null;

    function zoomed() { return Z.z > 1.01; }
    function zEl() { return M ? pr.querySelector('.page--img .p-sheet') : null; }

    function zApply() {
        var el = zEl(); if (!el) return;
        var base = parseFloat(el.dataset.baseZoom || '1') || 1;
        el.style.zoom = base * Z.z;
        el.style.marginLeft = Z.x + 'px';
        el.style.marginTop = Z.y + 'px';
        book.classList.toggle('is-zoomed', zoomed());
    }

    function zClamp() {
        var leaf = pr.getBoundingClientRect();
        if (!leaf.width) return;
        var w = leaf.width * Z.z, h = leaf.height * Z.z;
        Z.x = Math.min(0, Math.max(leaf.width - w, Z.x));
        Z.y = Math.min(0, Math.max(leaf.height - h, Z.y));
    }

    function zReset() { Z.z = 1; Z.x = 0; Z.y = 0; zApply(); }

    function zTo(z, cx, cy) {
        var leaf = pr.getBoundingClientRect();
        if (!leaf.width) return;
        var px = (cx == null ? leaf.left + leaf.width / 2 : cx) - leaf.left;
        var py = (cy == null ? leaf.top + leaf.height / 2 : cy) - leaf.top;
        var k = z / Z.z;
        Z.x = px - k * (px - Z.x);
        Z.y = py - k * (py - Z.y);
        Z.z = z;
        zClamp(); zApply();
    }

    function zToggle(cx, cy) {
        if (zoomed()) { Z.z = 1; Z.x = 0; Z.y = 0; zApply(); }
        else zTo(2.6, cx, cy);
    }

    function zDist(a, b) { var dx = a.x - b.x, dy = a.y - b.y; return Math.sqrt(dx * dx + dy * dy); }

    book.addEventListener('pointerdown', function (e) {
        if (!M) return;
        pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pts.size === 2) {
            var a = []; pts.forEach(function (v) { a.push(v); });
            pinch = { d: zDist(a[0], a[1]) || 1, z: Z.z };
            panStart = null;
        } else if (zoomed()) {
            panStart = { x: e.clientX - Z.x, y: e.clientY - Z.y };
        }
    }, true);

    book.addEventListener('pointermove', function (e) {
        if (!M || !pts.has(e.pointerId)) return;
        pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
        var a = []; pts.forEach(function (v) { a.push(v); });
        if (pts.size === 2 && pinch) {
            var d = zDist(a[0], a[1]);
            var z = Math.max(1, Math.min(4, pinch.z * (d / pinch.d)));
            zTo(z, (a[0].x + a[1].x) / 2, (a[0].y + a[1].y) / 2);
            if (e.cancelable) e.preventDefault();
            return;
        }
        if (panStart && zoomed()) {
            Z.x = e.clientX - panStart.x;
            Z.y = e.clientY - panStart.y;
            zClamp(); zApply();
            if (e.cancelable) e.preventDefault();
        }
    }, true);

    book.addEventListener('pointerup', function (e) {
        pts.delete(e.pointerId);
        if (pts.size < 2) pinch = null;
        if (pts.size === 0) panStart = null;
    }, true);

    book.addEventListener('pointercancel', function (e) {
        pts.delete(e.pointerId); pinch = null; panStart = null;
    }, true);

    /* ---------------- the margin: click to turn, drag to turn with the hand ---------------- */

    var tzL = document.getElementById('tzL');
    var tzR = document.getElementById('tzR');
    var zdrag = null, lastZoneUp = 0;

    function placeZones() {
        if (!tzL || !tzR) return;
        var sr = stage.getBoundingClientRect(), br = book.getBoundingClientRect();
        if (!br.width) return;
        var top = Math.max(0, br.top - sr.top), h = br.height;
        tzL.style.top = top + 'px'; tzL.style.height = h + 'px';
        tzL.style.left = '0px'; tzL.style.width = Math.max(0, br.left - sr.left) + 'px';
        tzR.style.top = top + 'px'; tzR.style.height = h + 'px';
        tzR.style.left = (br.right - sr.left) + 'px';
        tzR.style.width = Math.max(0, sr.right - br.right) + 'px';
    }

    function zoneDown(zone, e) {
        if (busy || document.getElementById('splash')) return;
        if (e.button != null && e.button !== 0) return;
        zdrag = { zone: zone, x0: e.clientX, d: null };
        try { zone.setPointerCapture(e.pointerId); } catch (err) {}
    }

    function zoneMove(e) {
        if (!zdrag) return;
        var dx = e.clientX - zdrag.x0;
        if (!zdrag.d && Math.abs(dx) > 6) {
            zdrag.d = dragStart(dx < 0 ? 1 : -1);       /* drag left = forward */
            if (!zdrag.d) { zdrag = null; return; }
        }
        if (zdrag.d) {
            var span = book.getBoundingClientRect().width * 0.55;
            dragSet(zdrag.d, Math.max(0, Math.min(180, Math.abs(dx) / span * 180)));
        }
    }

    function zoneUp(e) {
        if (!zdrag) return;
        var z = zdrag; zdrag = null;
        lastZoneUp = Date.now();
        if (z.d) { dragEnd(z.d); return; }
        if (Math.abs(e.clientX - z.x0) <= 6) {
            var right = z.zone === tzR;
            if (right) { if (s < LAST) go(s + 1); }
            else { if (s > 0) go(s - 1); }
        }
    }

    if (tzL && tzR) {
        [tzL, tzR].forEach(function (z) {
            z.addEventListener('pointerdown', function (e) { zoneDown(z, e); });
            z.addEventListener('click', function (e) {
                if (Date.now() - lastZoneUp < 500) return;      /* a pointer turn already happened */
                if (z === tzR) { if (s < LAST) go(s + 1); } else { if (s > 0) go(s - 1); }
            });
        });
        window.addEventListener('pointermove', zoneMove);
        window.addEventListener('pointerup', zoneUp);
        window.addEventListener('pointercancel', function () {
            if (zdrag && zdrag.d) { var d = zdrag.d; zdrag = null; dragEnd(d); } else zdrag = null;
        });
    }

    /* ---------------- pointer ---------------- */

    var px = null, moved = false, downAt = 0;

    book.addEventListener('pointerdown', function (e) {
        if (busy || document.getElementById('splash')) return;
        px = e.clientX; moved = false; drag = null; downAt = Date.now();
    });

    window.addEventListener('pointermove', function (e) {
        if (px === null) return;
        var dx = e.clientX - px;
        if (Math.abs(dx) > 8) moved = true;
        if (M) return;
        if (!drag && Math.abs(dx) > 8) { drag = dragStart(dx > 0 ? -1 : 1); if (!drag) return; }
        if (drag) {
            var k = (drag.dir > 0 ? -dx : dx) / (book.getBoundingClientRect().width * 0.7);
            dragSet(drag, Math.max(0, Math.min(1, k)) * 180);
        }
    });

    window.addEventListener('pointerup', function (e) {
        if (px === null) return;
        var dx = e.clientX - px;
        px = null;

        if (M) {
            if (!book.contains(e.target)) return;
            if (!zoomed() && Math.abs(dx) > 45) { mgo(mv + (dx < 0 ? 1 : -1)); return; }
            if (moved) return;                    /* a drag pans when zoomed, and is never a tap */
            if (e.target.closest && e.target.closest('a, button, [data-goto]')) return;
            var tx = e.clientX, ty = e.clientY, tg = e.target, now = Date.now();
            if (now - lastTap < 320) { clearTimeout(tapTimer); lastTap = 0; zToggle(tx, ty); return; }
            if (zoomed()) { lastTap = now; return; }   /* one tap while zoomed only waits for a second */
            lastTap = now;
            tapTimer = setTimeout(function () {
                lastTap = 0;
                    tapPage(pr, { clientX: tx, clientY: ty, target: tg });
            }, 320);
            return;
        }

        if (drag) { var d = drag; drag = null; dragEnd(d); return; }
        if (moved || !book.contains(e.target)) return;
        if (e.target.closest && e.target.closest('a, button, [data-goto]')) return;

        var slot = e.target.closest && e.target.closest('.slot');
        if (!slot) return;
        tapPage(slot, e);
    });

    window.addEventListener('pointercancel', function () {
        if (drag) { var d = drag; drag = null; dragEnd(d); }
        px = null;
    });

    /* a press on the leaf toggles the narration of the page you are on.
       It never turns: the margin outside the leaf is the turn. */
    function tapPage(slot, e) {
        if (M && zoomed()) return;
        var v = slot.id === 'pr' ? (M ? mv : valid(Rv(s))) : valid(Lv(s));
        if (!v) return;
        if (!NARR[v]) return;
        if (nPage === v && narrState === 'playing') { voice.pause(); narrState = 'paused'; narrUI(); }
        else if (nPage === v && narrState === 'paused' && voice.src) { narrState = 'playing'; narrUI(); voice.play().catch(function () {}); }
        else { voice.pause(); playPage(v); }
    }

    /* ---------------- controls ---------------- */

    btnNext.addEventListener('click', function () { M ? mgo(mv + 1) : go(s + 1); });
    btnPrev.addEventListener('click', function () { M ? mgo(mv - 1) : go(s - 1); });
    navR.addEventListener('click', function () { go(s + 1); });
    navL.addEventListener('click', function () { go(s - 1); });

    function syncVols() {
        if (volNm) volNm.value = volN.value;
        if (volMm) volMm.value = volM.value;
        applyVol();
    }

    /* the microphone: press it and that channel goes silent, and the bar reads zero
       with it; press it again and the level it had comes back */
    function setMic(which, on) {
        var vol = which === 'music' ? volM : volN;
        var row = document.querySelector('.vol[data-ch="' + which + '"]') ||
                  document.querySelector('.vol-mic[data-vol="' + which + '"]').parentNode;
        var rows = document.querySelectorAll('.vol-mic[data-vol="' + which + '"]');
        if (which === 'music') { musicMuted = on; if (on) { musicLevel = +volM.value; } }
        else { narrMuted = on; if (on) { narrLevel = +volN.value; } }
        if (on) vol.value = 0;
        else vol.value = (which === 'music' ? musicLevel : narrLevel) || 0;
        Array.prototype.forEach.call(rows, function (b) {
            b.setAttribute('aria-pressed', on ? 'true' : 'false');
            var r = b.parentNode;
            if (r && r.classList) r.classList.toggle('is-muted', on);
        });
        syncVols();
    }

    /* volume: the microphone mutes its channel, the bar sets the level */
    Array.prototype.forEach.call(document.querySelectorAll('.vol-mic'), function (b) {
        b.addEventListener('click', function (e) {
            e.preventDefault();
            var ch = b.getAttribute('data-vol') === 'music' ? 'music' : 'narr';
            setMic(ch, ch === 'music' ? !musicMuted : !narrMuted);
        });
    });
    volN.addEventListener('input', syncVols);
    volM.addEventListener('input', syncVols);
    if (volNm) volNm.addEventListener('input', function () { volN.value = volNm.value; syncVols(); });
    if (volMm) volMm.addEventListener('input', function () { volM.value = volMm.value; syncVols(); });

    var bHome = document.getElementById('bHome');
    if (bHome) bHome.addEventListener('click', function (e) { e.preventDefault(); goV(1); });

    /* ---------------- contents: the report's own sections ----------------
       The list is generated from the report's pages (assets/data/toc.js, built by
       tools/make-toc.py), so it cannot drift from what the pages say. Picking an
       entry turns to the spread that holds that page. */
    var tocPanel = document.getElementById('tocPanel');
    var bToc = document.getElementById('bToc');
    var tocList = document.getElementById('tocList');
    var bTocClose = document.getElementById('bTocClose');

    function buildToc() {
        var data = window.CBE_TOC || [];
        if (!tocList) return;
        tocList.innerHTML = '';
        data.forEach(function (e) {
            var li = document.createElement('li');
            if (e.kind === 'section') li.className = 'is-section';
            var b = document.createElement('button');
            b.type = 'button';
            b.innerHTML = '<span class="t">' + e.title + '</span><span class="n">' + e.page + '</span>';
            b.addEventListener('click', function () {
                closeToc();
                goV(e.page);
            });
            li.appendChild(b);
            tocList.appendChild(li);
        });
    }

    function openToc() {
        if (!tocPanel) return;
        tocPanel.classList.add('open');
        if (bToc) bToc.setAttribute('aria-expanded', 'true');
    }
    function closeToc() {
        if (!tocPanel) return;
        tocPanel.classList.remove('open');
        if (bToc) bToc.setAttribute('aria-expanded', 'false');
    }
    if (bToc) bToc.addEventListener('click', function (e) {
        e.stopPropagation();
        if (tocPanel.classList.contains('open')) closeToc(); else openToc();
    });
    if (bTocClose) bTocClose.addEventListener('click', closeToc);
    document.addEventListener('pointerdown', function (e) {
        if (tocPanel && tocPanel.classList.contains('open') &&
            !tocPanel.contains(e.target) && !bToc.contains(e.target)) closeToc();
    }, true);
    buildToc();

    /* the footer's page jump: type a page number, land on the spread that holds it */
    var pgJump = document.getElementById('pgJump');
    var pgNum = document.getElementById('pgNum');
    if (pgJump && pgNum) {
        pgJump.addEventListener('submit', function (e) {
            e.preventDefault();
            var v = parseInt(pgNum.value, 10);
            if (!v || v < 1 || v > TOTAL) { pgNum.value = ''; return; }
            pgNum.value = '';
            pgNum.blur();
            goV(v);
        });
    }

    document.addEventListener('keydown', function (e) {
        if (e.target.tagName === 'INPUT') return;
        if (document.getElementById('splash')) return;
        if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); M ? mgo(mv + 1) : go(s + 1); }
        else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); M ? mgo(mv - 1) : go(s - 1); }
        else if (e.key === ' ' || e.key === 'Enter') {
            if (e.target.closest && e.target.closest('a, button, [data-goto]')) return;
            e.preventDefault(); toggleNarr();
        }
    });

    /* ---------------- splash ---------------- */

    function hideSplash(withSound) {
        var sp = document.getElementById('splash');
        if (sp) sp.remove();
        if (withSound) startSound();
        else { muted = true; applyVol(); }
        book.focus();
    }
    document.getElementById('spSound').addEventListener('click', function () { hideSplash(true); });
    document.getElementById('spMute').addEventListener('click', function () { hideSplash(false); });

    /* ---------------- mode ---------------- */

    var mq = window.matchMedia('(max-width: ' + MOBILE + 'px)');

    function applyMode() {
        var on = mq.matches;
        if (on !== M) {
            if (on) mv = s === 0 ? 1 : 2 * s;
            else s = spreadOf(Math.min(mv, TOTAL));
            M = on;
            document.documentElement.classList.toggle('m', on);
        }
        sizeBook();
        render();
        refitSlots();
    }

    window.addEventListener('resize', function () { sizeBook(); render(); refitSlots(); placeZones(); sizeCorners(); });
    window.addEventListener('orientationchange', function () { setTimeout(applyMode, 200); });
    if (mq.addEventListener) mq.addEventListener('change', applyMode); else mq.addListener(applyMode);

    /* ---------------- start ---------------- */

    function loadPages() { return Promise.resolve(); }

    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { refitSlots(); placeZones(); });
    window.addEventListener('load', function () { setTimeout(function () { refitSlots(); placeZones(); sizeCorners(); }, 120); });

    book.tabIndex = 0;
    book.setAttribute('role', 'region');
    book.setAttribute('aria-label', 'The report. Arrow keys turn the page, space starts or pauses the narration.');

    var qs = new URLSearchParams(location.search);
    window.addEventListener('error', function (ev) {
        var d = document.createElement('pre'); d.id = 'jserr';
        d.textContent = 'JSERR ' + ev.message + ' @ ' + (ev.filename || '') + ':' + ev.lineno;
        document.body.appendChild(d);
    });
    if (qs.get('sp') === '0') { var sp0 = document.getElementById('splash'); if (sp0) sp0.remove(); }

    if (MT_Q.get('dbg') === '1') {
        setTimeout(function () {
            var imgs = [].slice.call(document.querySelectorAll('.page-img'));
            var d = imgs.map(function (i) { return (i.getAttribute('src') || '') + ':' + i.complete + ':' + i.naturalWidth; }).join(' | ');
            var st = stage.getBoundingClientRect();
            var i0 = imgs[0], pg0 = i0 && i0.closest('.p-sheet');
            var r = i0 ? i0.getBoundingClientRect() : null, rs = pg0 ? pg0.getBoundingClientRect() : null;
            var cs = pg0 ? getComputedStyle(pg0) : null;
            document.title = 'DBG M=' + M + ' n=' + imgs.length + ' ' + d + ' stage=' + Math.round(st.width) + 'x' + Math.round(st.height) +
                ' book=' + Math.round(book.getBoundingClientRect().width) +
                ' imgRect=' + (r ? [r.x, r.y, r.width, r.height].map(Math.round).join(',') : 'none') +
                ' sheetRect=' + (rs ? [rs.x, rs.y, rs.width, rs.height].map(Math.round).join(',') : 'none') +
                ' sheetCSS=' + (cs ? cs.opacity + '/' + cs.visibility + '/' + cs.display + '/zoom' + cs.zoom : 'n/a') +
                ' imgCSS=' + (i0 ? getComputedStyle(i0).visibility + '/' + getComputedStyle(i0).opacity + '/' + getComputedStyle(i0).display : 'n/a') +
                ' FREEZE=' + String(MT_FREEZE) +
                ' mtEls=' + document.querySelectorAll('.mt-el').length +
                ' anims=' + [].slice.call(document.querySelectorAll('.mt-el')).map(function (el) {
                    var a = el.getAnimations()[0];
                    return a ? (a.playState + '@' + Math.round(a.currentTime || 0)) : 'none';
                }).join(';') +
                ' tf=' + [].slice.call(document.querySelectorAll('.mt-el')).map(function (el) { return getComputedStyle(el).transform.slice(0, 40) + '/' + getComputedStyle(el).opacity; }).join(';');
        }, 1800);
    }

    loadPages().then(function (html) {
        pagesHtml = html;
        applyMode();
        var q = parseInt(new URLSearchParams(location.search).get('p'), 10);
        var h = /^#p(\d{1,2})$/.exec(location.hash || '');
        var start = q > 0 && q <= TOTAL ? q : (h ? parseInt(h[1], 10) : 0);
        if (start >= 1 && start <= TOTAL) { mv = start; s = spreadOf(start); render(); }
        applyVol();
    }).catch(function (err) {
        stage.innerHTML = '<p style="color:#F5E3C6;font:13px Helvetica,Arial;padding:24px;text-align:center">' +
            'The pages could not be loaded. Open the edition from a web address rather than from a file.</p>';
        console.error(err);
    });
})();
