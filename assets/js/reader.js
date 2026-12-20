/* Central Bank of Egypt — External Position of the Egyptian Economy
   A page-turning reader. Pages mirror the printed report, one for one.
   Mechanics follow the reference viewer; the pages are live HTML. */

(function () {
    'use strict';

    var TOTAL = 20;
    var MOBILE = 900;
    var NARR = { 4: ['p04'], 8: ['p08'], 9: ['p09'], 10: ['p10'], 13: ['p13'], 14: ['p14'] };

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
    var sheet = document.getElementById('sheet');
    var bMenu = document.getElementById('bMenu');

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
    var PAGE_AR = 1800 / 1241;          /* the rendered page's own proportions: nothing is stretched */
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
        return M ? Math.max(30, Math.min(48, Math.round(W * 0.085)))
                 : Math.max(96, Math.min(190, Math.round(W * 0.11)));
    }

    function sizeBook() {
        var side = sideMargin(stage.clientWidth);
        var padH = M ? 14 : 26;
        var availW = stage.clientWidth - side * 2;
        var availH = stage.clientHeight - padH;
        var ratio = 1241 / 1800;                      // the page image's own shape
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
        if (muted) return;
        var a = back ? paperBack : paper;
        try { a.currentTime = 0; a.volume = 0.75; a.play().catch(function () {}); } catch (e) {}
    }

    function applyVol() {
        voice.muted = muted;
        music.muted = muted;
        paper.muted = muted;
        paperBack.muted = muted;
        voice.volume = (+volN.value) / 100;
        var base = (+volM.value) / 100;
        music.volume = Math.max(0, Math.min(1, base * (narrState === 'playing' ? 0.3 : 1)));
    }

    function setMusic(on) {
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
        volNm.value = volN.value;
        volMm.value = volM.value;
        volNVal.textContent = volN.value;
        volMVal.textContent = volM.value;
        var a = document.getElementById('vol-narr-val-m'); if (a) a.textContent = volN.value;
        var b = document.getElementById('vol-music-val-m'); if (b) b.textContent = volM.value;
        applyVol();
    }

    /* volume: an icon with an up and a down, and the level in figures */
    Array.prototype.forEach.call(document.querySelectorAll('.vol-btn'), function (b) {
        b.addEventListener('click', function () {
            var t = b.getAttribute('data-vol') === 'music' ? volM : volN;
            var step = parseInt(b.getAttribute('data-step'), 10) || 0;
            var v = Math.max(0, Math.min(100, parseInt(t.value, 10) + step));
            t.value = v;
            syncVols();
        });
    });
    volN.addEventListener('input', syncVols);
    volM.addEventListener('input', syncVols);
    volNm.addEventListener('input', function () { volN.value = volNm.value; syncVols(); });
    volMm.addEventListener('input', function () { volM.value = volMm.value; syncVols(); });

    bMenu.addEventListener('click', function (e) {
        e.stopPropagation();
        sheet.classList.toggle('open');
    });
    document.addEventListener('pointerdown', function (e) {
        if (sheet.classList.contains('open') && !sheet.contains(e.target) && !bMenu.contains(e.target)) sheet.classList.remove('open');
    }, true);
    document.getElementById('mCover').addEventListener('click', function () { sheet.classList.remove('open'); goV(1); });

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
            sheet.classList.remove('open');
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
