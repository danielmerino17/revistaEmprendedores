/**
 * ============================================================================
 * EMPRENDEDORES — Reader Engine (StPageFlip Edition · v3 optimizado)
 * ============================================================================
 * js/reader.js | jQuery 1.12.4 + StPageFlip 2.0.7 (MIT License)
 *
 * 100% legal para distribución comercial.
 *
 * CORRECCIONES v3:
 *   ✅ Spread real de 2 páginas en el contenido (antes mostraba 1)
 *   ✅ Robustez en Android gama media (sin destroy/recreate frágil)
 *   ✅ Resize estable con debounce + recreación controlada
 *   ✅ Altura calculada sin depender de 100vh (barra URL móvil)
 *   ✅ Preloader que nunca bloquea más de lo necesario
 *   ✅ Manejo defensivo de errores de la librería
 * ============================================================================
 */

;(function ($, W, D) {
    'use strict';

    /* ==================================================================
       CONSTANTES
       ================================================================== */
    var C = {
        BP:            768,    // breakpoint móvil/desktop
        WHEEL_WAIT:    450,    // ms entre cambios con scroll
        SWIPE_MIN:     40,     // px mínimos para swipe
        PAGE_RATIO:    0.7071, // fallback A4; se recalcula con la portada real
        ZOOM_TIP_MS:   1800,
        PANEL_LOCK:    350,
        FLIP_DURATION: 700,
        RESIZE_DEBOUNCE: 250,  // ms debounce para resize
        PRELOAD_PRIMARY: 4,    // páginas críticas a decodificar antes de mostrar
        PRELOAD_TIMEOUT: 4000  // ms máximo de espera del preloader
    };

    var total  = (W.CF && W.CF.total) || 0;
    var revNum = (W.CF && W.CF.num)   || 0;
    var BK_KEY = 'cf_bookmarks_' + revNum;

    /* ==================================================================
       ESTADO
       ================================================================== */
    var S = {
        ready:           false,
        portrait:        false,   // true = 1 página (móvil); false = 2 páginas (desktop)
        zoomLevel:       0,
        wheelOk:         true,
        dragging:        false,
        dx0: 0, dy0: 0, sl0: 0, st0: 0,
        tx0: 0, ty0: 0,
        searchOpen:      false,
        indexOpen:       false,
        panelOpenedAt:   0,
        bookmarks:       {},
        isTransitioning: false,
        lastW:           0,       // último ancho de viewport (para detectar cambios reales)
        lastH:           0,
        resizeTimer:     null
    };

    var pageFlip = null;
    var ORIGINAL_HTML = null;     // snapshot del DOM de páginas

    /* ==================================================================
       CACHE DOM
       ================================================================== */
    var $mag, $stage, $pre, $zw, $tip,
        $bPrev, $bNext, $bZoom, $bFirst, $bSearch, $bIndex, $bBookmark,
        $pgNow, $pgMax,
        $sPanel, $sInput, $sGo, $sClose, $sThumbs,
        $iPanel, $iClose, $iLinks,
        $overlay;

    /* ==================================================================
       HELPERS
       ================================================================== */
    function currentPage() {
        if (!S.ready || !pageFlip) return 1;
        try { return pageFlip.getCurrentPageIndex() + 1; }
        catch (e) { return 1; }
    }

    /** Altura real disponible — usa visualViewport si existe (móvil) */
    function viewportSize() {
        var vv = W.visualViewport;
        var wW = vv ? vv.width  : (W.innerWidth  || D.documentElement.clientWidth  || 360);
        var wH = vv ? vv.height : (W.innerHeight || D.documentElement.clientHeight || 640);
        return { w: wW, h: wH };
    }

    /* ==================================================================
       1. MEDIR ESPACIO  →  dimensiones de UNA página
       ==================================================================
       StPageFlip recibe el tamaño de UNA página. En landscape (desktop)
       muestra 2 lado a lado automáticamente; en portrait (móvil) muestra 1.
       El truco para que el "spread" se vea completo es calcular el ancho
       de página tal que 2 páginas + alto quepan en pantalla.
       ================================================================== */
    function measure() {
        var vp   = viewportSize();
        var hdrH = (D.getElementById('hdr')     || {}).offsetHeight || 50;
        var tbH  = (D.getElementById('toolbar')  || {}).offsetHeight || 48;
        var availW = Math.max(200, vp.w - 8);
        var availH = Math.max(160, vp.h - hdrH - tbH - 8);

        var portrait = vp.w < C.BP;

        // Altura candidata = todo el alto disponible
        var pageH = availH;
        var pageW = Math.round(pageH * C.PAGE_RATIO);

        if (portrait) {
            // 1 sola página: limitar por ancho disponible
            if (pageW > availW) {
                pageW = availW;
                pageH = Math.round(pageW / C.PAGE_RATIO);
            }
        } else {
            // 2 páginas lado a lado: el spread no puede exceder availW
            if (pageW * 2 > availW) {
                pageW = Math.floor(availW / 2);
                pageH = Math.round(pageW / C.PAGE_RATIO);
            }
        }

        return {
            w:        Math.max(pageW, 200),
            h:        Math.max(pageH, 260),
            portrait: portrait
        };
    }

    /* ==================================================================
       2. SNAPSHOT / RESTORE del DOM de páginas
       ==================================================================
       StPageFlip.destroy() ELIMINA el elemento raíz (#magazine) del DOM.
       Por eso guardamos (a) el HTML interno original de las páginas y
       (b) una referencia al padre estable (#zoom-wrap), para poder
       reconstruir #magazine limpio antes de cada recreación.
       ================================================================== */
    function snapshotPages() {
        if (ORIGINAL_HTML === null) {
            var mag = D.getElementById('magazine');
            if (mag) ORIGINAL_HTML = mag.innerHTML;
        }
    }

    /** Garantiza que exista un #magazine limpio dentro de #zoom-wrap,
        con las páginas originales restauradas. Devuelve el elemento. */
    function rebuildMagazine() {
        var parent = D.getElementById('zoom-wrap');
        var mag = D.getElementById('magazine');
        if (!mag) {
            // destroy() lo eliminó: lo recreamos
            mag = D.createElement('div');
            mag.id = 'magazine';
            parent.appendChild(mag);
        }
        // Restaurar páginas originales (limpia cualquier wrapper de StPageFlip)
        if (ORIGINAL_HTML !== null) {
            mag.innerHTML = ORIGINAL_HTML;
        }
        return mag;
    }

    /* ==================================================================
       3. CREAR INSTANCIA STPAGEFLIP
       ================================================================== */
    function createInstance(dim, startIndex) {
        // Reconstruir #magazine limpio (necesario tras destroy en resize)
        var el = rebuildMagazine();
        $mag = $(el);  // re-cachear referencia jQuery

        pageFlip = new W.St.PageFlip(el, {
            width:            dim.w,
            height:           dim.h,
            size:             'fixed',
            minWidth:         200,
            maxWidth:         3000,
            minHeight:        260,
            maxHeight:        3200,
            maxShadowOpacity: 0.5,
            showCover:        true,          // portada y contraportada solas
            mobileScrollSupport: false,
            usePortrait:      dim.portrait,  // true=1 pág, false=2 págs
            startPage:        startIndex || 0,
            drawShadow:       true,
            flippingTime:     C.FLIP_DURATION,
            useMouseEvents:   true,
            swipeDistance:    C.SWIPE_MIN,
            clickEventForward: true,
            disableFlipByClick: false
        });

        var loadFn = (typeof pageFlip.loadFromHTML === 'function')
            ? 'loadFromHTML' : 'loadFromHtml';
        pageFlip[loadFn](el.querySelectorAll('.pg'));

        pageFlip.on('flip', function (e) {
            onPageTurned((e.data | 0) + 1);
        });
        pageFlip.on('changeState', function (e) {
            if (e.data === 'flipping')      S.isTransitioning = true;
            else if (e.data === 'read')     S.isTransitioning = false;
        });

        S.portrait = dim.portrait;
    }

    /* ==================================================================
       4. INIT
       ================================================================== */
    function initPageFlip() {
        if (!W.St || !W.St.PageFlip) {
            console.error('[Reader] StPageFlip no disponible.');
            // Fallback: mostrar primera imagen estática para no dejar pantalla negra
            $mag.css({ 'overflow': 'auto' });
            return false;
        }
        if (total === 0) return false;

        snapshotPages();
        var dim = measure();
        try {
            createInstance(dim, 0);
        } catch (err) {
            console.error('[Reader] Error al crear StPageFlip:', err);
            return false;
        }

        S.ready = true;
        S.lastW = viewportSize().w;
        S.lastH = viewportSize().h;
        refreshUI(1);
        return true;
    }

    function onPageTurned(pg) {
        refreshUI(pg);
        var look = S.portrait ? pg + 1 : pg + 2;
        if (look <= total) {
            ensureDecoded(look);
            if (!S.portrait && look + 1 <= total) ensureDecoded(look + 1);
        }
    }

    /* ==================================================================
       5. RESIZE  (debounce + recreación solo si cambió de verdad)
       ================================================================== */
    function handleResize() {
        if (!S.ready) return;

        var vp = viewportSize();
        // Ignorar microcambios (barra URL Android sube/baja ~50-100px de alto)
        var dwChanged = Math.abs(vp.w - S.lastW) > 2;
        var portraitNow = vp.w < C.BP;
        var portraitChanged = portraitNow !== S.portrait;

        // Solo recreamos si cambió el ancho significativamente o cambió de modo.
        // Los cambios de SOLO altura (barra URL) NO recrean → evita parpadeos y cuelgues en Android.
        if (!dwChanged && !portraitChanged) return;

        if (S.zoomLevel > 0) zoomReset();
        closeAllPanels();

        var pg  = currentPage();
        var dim = measure();

        S.lastW = vp.w;
        S.lastH = vp.h;
        S.isTransitioning = true;
        $zw.addClass('is-swapping');   // fade sobre el padre estable

        W.setTimeout(function () {
            // Destruir instancia previa de forma segura (esto elimina #magazine)
            if (pageFlip) {
                try { pageFlip.destroy(); } catch (e) {}
                pageFlip = null;
            }
            // createInstance() reconstruye #magazine limpio dentro de #zoom-wrap
            try {
                createInstance(dim, pg - 1);
                refreshUI(pg);
            } catch (err) {
                console.error('[Reader] resize recreate falló:', err);
            }

            requestAnimationFrame(function () {
                $zw.removeClass('is-swapping');
                W.setTimeout(function () { S.isTransitioning = false; }, 300);
            });
        }, 200);
    }

    function onResize() {
        if (S.resizeTimer) W.clearTimeout(S.resizeTimer);
        S.resizeTimer = W.setTimeout(handleResize, C.RESIZE_DEBOUNCE);
    }

    /* ==================================================================
       6. UI
       ================================================================== */
    function refreshUI(pg) {
        $pgNow.text(pg);
        $bPrev.attr('aria-hidden', pg <= 1     ? 'true' : 'false');
        $bNext.attr('aria-hidden', pg >= total ? 'true' : 'false');
        if ($sThumbs && $sThumbs.length) {
            $sThumbs.removeClass('is-current')
                    .filter('[data-pg="' + pg + '"]').addClass('is-current');
        }
        $bBookmark.toggleClass('is-bookmarked', !!S.bookmarks[pg]);
    }

    /* ==================================================================
       7. PRE-DECODE de imágenes
       ================================================================== */
    function findImg(pg) {
        var sel = '.pg[data-pg="' + pg + '"] .pg-img';
        return D.querySelector('#magazine ' + sel)
            || D.querySelector('.stf__wrapper ' + sel)
            || (D.querySelectorAll('.pg-img')[pg - 1] || null);
    }

    function ensureDecoded(pg) {
        var el = findImg(pg);
        if (!el) return Promise.resolve();
        if (el.complete && el.naturalWidth > 0) {
            return el.decode ? el.decode().catch(function () {}) : Promise.resolve();
        }
        return new Promise(function (resolve) {
            var done = false;
            function fin() {
                if (done) return; done = true;
                if (el.decode) el.decode().then(resolve).catch(resolve);
                else resolve();
            }
            el.addEventListener('load', fin, { once: true });
            el.addEventListener('error', fin, { once: true });
            if (el.loading === 'lazy') el.loading = 'eager';
            W.setTimeout(fin, 900);
        });
    }

    /* ==================================================================
       8. NAVEGACIÓN
       ================================================================== */
    function goPage(pg) {
        if (!S.ready || !pageFlip) return;
        pg = parseInt(pg, 10);
        if (isNaN(pg) || pg < 1 || pg > total) return;
        if (pg === currentPage()) return;
        ensureDecoded(pg);
        if (!S.portrait) { ensureDecoded(pg + 1); ensureDecoded(pg - 1); }
        try { pageFlip.flip(pg - 1); } catch (e) {}
        if (S.zoomLevel > 0) zoomCenterScroll();
    }

    function goNext() {
        if (!S.ready || !pageFlip || S.isTransitioning) return;
        try { pageFlip.flipNext(); } catch (e) {}
        if (S.zoomLevel > 0) zoomCenterScroll();
    }
    function goPrev() {
        if (!S.ready || !pageFlip || S.isTransitioning) return;
        try { pageFlip.flipPrev(); } catch (e) {}
        if (S.zoomLevel > 0) zoomCenterScroll();
    }

    function bindNav() {
        $bPrev.on('click',  function (e) { e.preventDefault(); goPrev(); });
        $bNext.on('click',  function (e) { e.preventDefault(); goNext(); });
        $bFirst.on('click', function (e) { e.preventDefault(); goPage(1); });
    }

    function bindKeys() {
        $(D).on('keydown', function (e) {
            if (e.keyCode === 27) { closeAllPanels(); if (S.zoomLevel > 0) zoomReset(); return; }
            if (S.searchOpen || S.indexOpen) return;
            var tag = (e.target.tagName || '').toLowerCase();
            if (tag === 'input' || tag === 'textarea') return;
            if (e.keyCode === 37) { e.preventDefault(); goPrev(); }
            if (e.keyCode === 39) { e.preventDefault(); goNext(); }
            if (e.keyCode === 36) { e.preventDefault(); goPage(1); }
            if (e.keyCode === 35) { e.preventDefault(); goPage(total); }
        });
    }

    /* ==================================================================
       9. WHEEL
       ================================================================== */
    function bindWheel() {
        var ev = ('onwheel' in D) ? 'wheel'
               : ('onmousewheel' in D) ? 'mousewheel' : 'DOMMouseScroll';
        $stage[0].addEventListener(ev, function (e) {
            if (e.ctrlKey) return;  // Ctrl+rueda = zoom (lo maneja bindZoom)
            if (S.zoomLevel > 0 || !S.ready || S.searchOpen || S.indexOpen || S.isTransitioning) return;
            if (!S.wheelOk) return;
            var delta = (e.deltaY !== undefined) ? e.deltaY
                      : (e.wheelDelta !== undefined) ? -e.wheelDelta : (e.detail || 0);
            if (!delta) return;
            e.preventDefault();
            S.wheelOk = false;
            if (delta > 0) goNext(); else goPrev();
            W.setTimeout(function () { S.wheelOk = true; }, C.WHEEL_WAIT);
        }, { passive: false });
    }

    /* ==================================================================
       10. SWIPE  (solo cuando hay zoom; sin zoom lo maneja StPageFlip)
       ================================================================== */
    function bindSwipe() {
        var el = $stage[0], tracking = false;
        el.addEventListener('touchstart', function (e) {
            if (!S.ready || S.searchOpen || S.indexOpen || S.isTransitioning) return;
            if (e.touches.length !== 1 || S.zoomLevel === 0) return;
            S.tx0 = e.touches[0].clientX; S.ty0 = e.touches[0].clientY; tracking = true;
        }, { passive: true });
        el.addEventListener('touchend', function (e) {
            if (!tracking || !S.ready) { tracking = false; return; }
            tracking = false;
            if (S.zoomLevel > 0 && S.dragging) return;
            var t = e.changedTouches[0];
            var dx = t.clientX - S.tx0, dy = t.clientY - S.ty0;
            if (Math.abs(dx) < C.SWIPE_MIN || Math.abs(dy) > Math.abs(dx) * 0.8) return;
            if (dx < 0) goNext(); else goPrev();
        }, { passive: true });
    }

    /* ==================================================================
       11. ZOOM  (mejorado)
       ==================================================================
       - 3 niveles: 0 = normal, 1 = 1.8x, 2 = 3x
       - Zoom centrado en el PUNTO donde el usuario hace click / doble-tap
       - Pinch-to-zoom con dos dedos en móvil
       - Arrastre para desplazarse cuando hay zoom
       - Ctrl + rueda para zoom fino en desktop
       El zoom se aplica con transform:scale sobre #zoom-wrap y el
       desplazamiento con scroll de #stage.
       ================================================================== */
    var ZOOM_SCALES = [1, 1.8, 3];

    function currentScale() { return ZOOM_SCALES[S.zoomLevel] || 1; }

    /** Aplica el nivel de zoom actual, opcionalmente centrado en (px,py)
        que son coordenadas de cliente (viewport). */
    function applyZoom(px, py) {
        $bZoom.removeClass('is-active is-active-2');
        $zw.removeClass('is-zoomed-1 is-zoomed-2');

        if (S.zoomLevel === 0) {
            $stage.removeClass('zoom-on');
            $tip.removeClass('show');
            $zw.css('transform', '');
            return;
        }

        var scale = currentScale();
        $bZoom.addClass(S.zoomLevel === 1 ? 'is-active' : 'is-active-2');
        $stage.addClass('zoom-on');
        $zw.css('transform', 'scale(' + scale + ')');

        // Tip informativo
        $tip.addClass('show');
        W.setTimeout(function () { $tip.removeClass('show'); }, C.ZOOM_TIP_MS);

        // Centrar el scroll en el punto indicado (o al centro si no se dio)
        zoomToPoint(px, py, scale);
    }

    /** Ajusta el scroll de #stage para que el punto (px,py) del viewport
        quede centrado tras escalar. */
    function zoomToPoint(px, py, scale) {
        W.setTimeout(function () {
            var st = $stage[0];
            var rect = st.getBoundingClientRect();
            if (px == null || py == null) {
                // centro del libro
                st.scrollLeft = (st.scrollWidth  - st.clientWidth)  / 2;
                st.scrollTop  = (st.scrollHeight - st.clientHeight) / 2;
                return;
            }
            // Posición relativa del punto dentro del stage (0..1)
            var relX = (px - rect.left + st.scrollLeft) / st.scrollWidth;
            var relY = (py - rect.top  + st.scrollTop)  / st.scrollHeight;
            // Tras escalar, llevar ese punto al centro del viewport
            st.scrollLeft = relX * st.scrollWidth  - st.clientWidth  / 2;
            st.scrollTop  = relY * st.scrollHeight - st.clientHeight / 2;
        }, 60);
    }

    function zoomToggle(px, py) {
        if (!S.ready) return;
        S.zoomLevel = (S.zoomLevel + 1) % 3;
        applyZoom(px, py);
    }
    function zoomReset() { S.zoomLevel = 0; applyZoom(); }

    /** Zoom directo a un nivel concreto centrado en un punto */
    function zoomToLevel(level, px, py) {
        if (!S.ready) return;
        S.zoomLevel = Math.max(0, Math.min(2, level));
        applyZoom(px, py);
    }

    function bindZoom() {
        // Botón de la toolbar: cicla niveles, centrado en el medio
        $bZoom.on('click', function (e) { e.preventDefault(); zoomToggle(); });

        // Doble click / doble tap sobre el libro: zoom al punto
        var lastTap = 0;
        $stage[0].addEventListener('dblclick', function (e) {
            e.preventDefault();
            zoomToggle(e.clientX, e.clientY);
        });
        $stage[0].addEventListener('touchend', function (e) {
            var now = Date.now();
            if (now - lastTap < 300 && e.changedTouches.length) {
                // doble tap
                var t = e.changedTouches[0];
                zoomToggle(t.clientX, t.clientY);
                e.preventDefault();
            }
            lastTap = now;
        }, { passive: false });

        // Ctrl + rueda: zoom fino en desktop
        var wheelEv = ('onwheel' in D) ? 'wheel' : 'mousewheel';
        $stage[0].addEventListener(wheelEv, function (e) {
            if (!e.ctrlKey) return;       // solo con Ctrl (gesto de zoom)
            e.preventDefault();
            var delta = (e.deltaY !== undefined) ? e.deltaY : -e.wheelDelta;
            if (delta < 0) zoomToLevel(S.zoomLevel + 1, e.clientX, e.clientY);
            else           zoomToLevel(S.zoomLevel - 1, e.clientX, e.clientY);
        }, { passive: false });
    }

    /* ==================================================================
       12. DRAG (pan) + PINCH-TO-ZOOM con zoom activo
       ================================================================== */
    function bindDrag() {
        var el = $stage[0];

        /* ---- Mouse: arrastrar para desplazar ---- */
        el.addEventListener('mousedown', function (e) {
            if (S.zoomLevel === 0) return;
            S.dragging = true;
            S.dx0 = e.clientX; S.dy0 = e.clientY;
            S.sl0 = el.scrollLeft; S.st0 = el.scrollTop;
            e.preventDefault();
        });
        el.addEventListener('mousemove', function (e) {
            if (!S.dragging) return;
            el.scrollLeft = S.sl0 - (e.clientX - S.dx0);
            el.scrollTop  = S.st0 - (e.clientY - S.dy0);
        });
        el.addEventListener('mouseup',    function () { S.dragging = false; });
        el.addEventListener('mouseleave', function () { S.dragging = false; });

        /* ---- Touch: 1 dedo = pan; 2 dedos = pinch-zoom ---- */
        var pinchStartDist = 0;
        var pinchStartLevel = 0;

        function dist(t1, t2) {
            var dx = t1.clientX - t2.clientX, dy = t1.clientY - t2.clientY;
            return Math.sqrt(dx * dx + dy * dy);
        }

        el.addEventListener('touchstart', function (e) {
            if (e.touches.length === 2) {
                // Inicio de pinch
                pinchStartDist = dist(e.touches[0], e.touches[1]);
                pinchStartLevel = S.zoomLevel;
                S.dragging = false;
            } else if (e.touches.length === 1 && S.zoomLevel > 0) {
                // Inicio de pan
                S.dragging = false;
                S.dx0 = e.touches[0].clientX; S.dy0 = e.touches[0].clientY;
                S.sl0 = el.scrollLeft; S.st0 = el.scrollTop;
            }
        }, { passive: true });

        el.addEventListener('touchmove', function (e) {
            if (e.touches.length === 2 && pinchStartDist > 0) {
                // Pinch: comparar distancia actual con inicial
                var d = dist(e.touches[0], e.touches[1]);
                var ratio = d / pinchStartDist;
                var midX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
                var midY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
                if (ratio > 1.25 && S.zoomLevel < 2) {
                    zoomToLevel(pinchStartLevel + 1, midX, midY);
                    pinchStartDist = d;  // resetear para el siguiente paso
                } else if (ratio < 0.8 && S.zoomLevel > 0) {
                    zoomToLevel(pinchStartLevel - 1, midX, midY);
                    pinchStartDist = d;
                }
                return;
            }
            if (e.touches.length === 1 && S.zoomLevel > 0) {
                var t = e.touches[0];
                var dx = Math.abs(t.clientX - S.dx0), dy = Math.abs(t.clientY - S.dy0);
                if (dx > 6 || dy > 6) {
                    S.dragging = true;
                    el.scrollLeft = S.sl0 - (t.clientX - S.dx0);
                    el.scrollTop  = S.st0 - (t.clientY - S.dy0);
                }
            }
        }, { passive: true });

        el.addEventListener('touchend', function (e) {
            if (e.touches.length < 2) pinchStartDist = 0;
        }, { passive: true });
    }

    /* ==================================================================
       13. PANEL BÚSQUEDA
       ================================================================== */
    function searchOpenFn() {
        closeAllPanels();
        S.searchOpen = true; S.panelOpenedAt = Date.now();
        $sPanel.addClass('is-open'); $overlay.addClass('is-open');
        refreshThumbBookmarks();
        W.setTimeout(function () { try { $sInput.focus(); } catch (e) {} }, 320);
    }
    function searchCloseFn() {
        S.searchOpen = false;
        $sPanel.removeClass('is-open'); $overlay.removeClass('is-open');
        try { $sInput.blur(); } catch (e) {}
    }
    function bindSearch() {
        $bSearch.on('click', function (e) { e.preventDefault(); e.stopPropagation(); S.searchOpen ? searchCloseFn() : searchOpenFn(); });
        $sClose.on('click touchend', function (e) { e.preventDefault(); e.stopPropagation(); searchCloseFn(); });
        $sGo.on('click', function (e) { e.preventDefault(); goPage($sInput.val()); searchCloseFn(); });
        $sInput.on('keydown', function (e) { if (e.keyCode === 13) { e.preventDefault(); goPage($sInput.val()); searchCloseFn(); } });
        $sThumbs.on('click', function (e) { e.preventDefault(); goPage($(this).data('pg')); searchCloseFn(); });
    }

    /* ==================================================================
       14. PANEL ÍNDICE
       ================================================================== */
    function indexOpenFn() {
        closeAllPanels();
        S.indexOpen = true; S.panelOpenedAt = Date.now();
        $iPanel.addClass('is-open'); $overlay.addClass('is-open');
    }
    function indexCloseFn() {
        S.indexOpen = false;
        $iPanel.removeClass('is-open'); $overlay.removeClass('is-open');
    }
    function bindIndex() {
        $bIndex.on('click', function (e) { e.preventDefault(); e.stopPropagation(); S.indexOpen ? indexCloseFn() : indexOpenFn(); });
        $iClose.on('click touchend', function (e) { e.preventDefault(); e.stopPropagation(); indexCloseFn(); });
        $iLinks.on('click', function (e) { e.preventDefault(); goPage($(this).data('pg')); indexCloseFn(); });
    }

    function closeAllPanels() {
        if (S.searchOpen) searchCloseFn();
        if (S.indexOpen)  indexCloseFn();
    }
    function bindOverlay() {
        $overlay.on('click touchend', function (e) {
            e.preventDefault(); e.stopPropagation();
            if (Date.now() - S.panelOpenedAt < C.PANEL_LOCK) return;
            closeAllPanels();
        });
    }

    /* ==================================================================
       15. MARCADORES
       ================================================================== */
    function bkLoad() {
        try { var raw = W.localStorage.getItem(BK_KEY); if (raw) S.bookmarks = JSON.parse(raw); }
        catch (e) { S.bookmarks = {}; }
    }
    function bkSave() {
        try { W.localStorage.setItem(BK_KEY, JSON.stringify(S.bookmarks)); } catch (e) {}
    }
    function bkToggle(pg) {
        pg = String(pg);
        if (S.bookmarks[pg]) delete S.bookmarks[pg]; else S.bookmarks[pg] = true;
        bkSave();
        $bBookmark.toggleClass('is-bookmarked', !!S.bookmarks[pg]);
        refreshThumbBookmarks();
    }
    function refreshThumbBookmarks() {
        if (!$sThumbs || !$sThumbs.length) return;
        $sThumbs.each(function () {
            var $t = $(this);
            $t.toggleClass('is-bookmarked', !!S.bookmarks[String($t.data('pg'))]);
        });
    }
    function bindBookmarks() {
        bkLoad();
        $bBookmark.on('click', function (e) { e.preventDefault(); if (!S.ready) return; bkToggle(currentPage()); });
    }

    /* ==================================================================
       16. ANTI-COPIA
       ================================================================== */
    function bindAntiCopy() {
        $(D).on('contextmenu', function (e) { e.preventDefault(); return false; });
        $(D).on('keydown', function (e) {
            if (e.ctrlKey && (e.keyCode === 83 || e.keyCode === 80)) { e.preventDefault(); return false; }
            if (e.ctrlKey && e.keyCode === 67) {
                var tag = (e.target.tagName || '').toLowerCase();
                if (tag !== 'input' && tag !== 'textarea') { e.preventDefault(); return false; }
            }
            if (e.keyCode === 44) { e.preventDefault(); return false; }
        });
        $(D).on('dragstart', function (e) {
            if (e.target.tagName === 'IMG') { e.preventDefault(); return false; }
        });
    }

    /* ==================================================================
       17. PRELOADER
       ==================================================================
       En desktop hacemos warmup progresivo de todas las páginas.
       En móvil (o equipos con poca memoria) NO: dejamos que el lazy-load
       nativo + el prefetch puntual alrededor de la página actual gestionen
       la memoria. Decodificar 122 JPG de 1.2MB agota la RAM en gama media.
       ================================================================== */
    function deviceIsLowMemory() {
        // navigator.deviceMemory: GB de RAM aproximados (Chrome/Android)
        var mem = (W.navigator && W.navigator.deviceMemory) || 0;
        if (mem && mem <= 4) return true;
        // Heurística de respaldo: pantalla pequeña = tratar como móvil
        return viewportSize().w < C.BP;
    }

    function preloadAndGo() {
        var $imgs = $('#magazine .pg-img');
        var primary = Math.min(C.PRELOAD_PRIMARY, $imgs.length);
        var finished = false, ratioDone = false;
        var lowMem = deviceIsLowMemory();

        function go() {
            if (finished) return; finished = true;
            var ok = initPageFlip();
            W.setTimeout(function () {
                $pre.fadeOut(380, function () { $stage.addClass('revealed'); });
            }, 180);
            // Warmup masivo SOLO en equipos con memoria suficiente
            if (ok && !lowMem) warmup(primary);
        }

        function warmup(start) {
            var idx = start, BATCH = 2;
            function batch() {
                if (idx >= $imgs.length) return;
                var arr = [];
                for (var i = 0; i < BATCH && idx < $imgs.length; i++, idx++) arr.push(ensureDecoded(idx + 1));
                Promise.all(arr).then(function () {
                    if (W.requestIdleCallback) W.requestIdleCallback(batch, { timeout: 2500 });
                    else W.setTimeout(batch, 260);
                });
            }
            if (W.requestIdleCallback) W.requestIdleCallback(batch, { timeout: 2500 });
            else W.setTimeout(batch, 320);
        }

        if (primary === 0) { go(); return; }

        var proms = [];
        $imgs.slice(0, primary).each(function (i) {
            var imgEl = this, src = $(this).attr('src');
            proms.push(new Promise(function (resolve) {
                var off = new Image();
                off.onload = function () {
                    if (!ratioDone && i === 0 && off.naturalWidth && off.naturalHeight) {
                        C.PAGE_RATIO = off.naturalWidth / off.naturalHeight;
                        ratioDone = true;
                    }
                    if (imgEl.decode) imgEl.decode().then(resolve).catch(resolve);
                    else resolve();
                };
                off.onerror = resolve;
                off.src = src;
                if (imgEl.loading === 'lazy') imgEl.loading = 'eager';
            }));
        });
        Promise.all(proms).then(go);
        W.setTimeout(go, C.PRELOAD_TIMEOUT);  // fallback duro
    }

    /* ==================================================================
       18. DOCUMENT READY
       ================================================================== */
    $(function () {
        $mag       = $('#magazine');
        $stage     = $('#stage');
        $pre       = $('#preloader');
        $zw        = $('#zoom-wrap');
        $tip       = $('#zoom-tip');
        $bPrev     = $('#bt-prev');
        $bNext     = $('#bt-next');
        $bZoom     = $('#bt-zoom');
        $bFirst    = $('#bt-first');
        $bSearch   = $('#bt-search');
        $bIndex    = $('#bt-index');
        $bBookmark = $('#bt-bookmark');
        $pgNow     = $('#pg-now');
        $pgMax     = $('#pg-max');
        $sPanel    = $('#search-panel');
        $sInput    = $('#sp-input');
        $sGo       = $('#sp-go');
        $sClose    = $('#sp-close');
        $sThumbs   = $('.sp-thumb');
        $iPanel    = $('#index-panel');
        $iClose    = $('#ip-close');
        $iLinks    = $('.ipanel__link');
        $overlay   = $('#panel-overlay');

        $pgMax.text(total);

        bindNav(); bindKeys(); bindSearch(); bindIndex(); bindOverlay();
        bindWheel(); bindSwipe(); bindZoom(); bindDrag();
        bindBookmarks(); bindAntiCopy();

        $sPanel.on('click touchend', function (e) { e.stopPropagation(); });
        $iPanel.on('click touchend', function (e) { e.stopPropagation(); });
    });

    /* ==================================================================
       19. WINDOW LOAD
       ================================================================== */
    $(W).on('load', function () {
        preloadAndGo();
        $(W).on('resize orientationchange', onResize);
        if (W.visualViewport) {
            // Solo escuchamos cambios de ANCHO en visualViewport (no scroll/zoom del SO)
            W.visualViewport.addEventListener('resize', onResize);
        }
    });

})(jQuery, window, document);
