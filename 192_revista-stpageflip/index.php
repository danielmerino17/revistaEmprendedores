<?php
/**
 * ============================================================================
 * EMPRENDEDORES — Visor de Revista Digital (Flipbook)
 * ============================================================================
 * PHP 5.3+ | Mobile-First | StPageFlip (MIT License)
 *
 * 100% legal para distribución comercial y suscripción.
 *
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║  CONFIGURACIÓN DE LA REVISTA — EDITAR AQUÍ AL ACTUALIZAR EDICIÓN     ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

// ---------------------------------------------------------------------------
// ► NÚMERO DE LA REVISTA (cambiar cada edición)
// ---------------------------------------------------------------------------
$revista_num = 192;

// ---------------------------------------------------------------------------
// ► ÍNDICE DE SECCIONES
//   Cada entrada: 'titulo', 'pagina' (inicio), 'pdf' (nombre del archivo)
//   Los PDFs deben estar en /pdf/ con formato: emprendedoresNUM_SECCION.pdf
//
//   AL ACTUALIZAR LA REVISTA:
//   1. Cambiar $revista_num arriba (ej: 220)
//   2. Actualizar los títulos, páginas y nombres de PDF abajo
//   3. Subir las nuevas imágenes a /img/
//   4. Subir los nuevos PDFs a /pdf/
// ---------------------------------------------------------------------------
$indice = array(
    array(
        'titulo' => 'Incubación de empresas en la Facultad de Economía de la UNAM',
        'pagina' => 6,
        'pdf'    => '192_ART' . $revista_num . '_1.pdf'
    ),
    array(
        'titulo' => 'Emprendimiento y Mipyme en la región del Altiplano Potosino',
        'pagina' => 10,
        'pdf'    => '192_ART' . $revista_num . '_2.pdf'
    ),
    array(
        'titulo' => 'Desarrollo empresarial en la FCA de la UADY: Experiencias y retos',
        'pagina' => 14,
        'pdf'    => '192_ART' . $revista_num . '_3.pdf'
    ),
    array(
        'titulo' => 'El quehacer de la Coordinación de Vinculación y Transferencia Tecnológica',
        'pagina' => 19,
        'pdf'    => '192_ART' . $revista_num . '_4.pdf'
    ),
    array(
        'titulo' => 'Immigrant self-organized community networks in Chicago',
        'pagina' => 25,
        'pdf'    => '192_ART' . $revista_num . '_5.pdf'
    ),
    array(
        'titulo' => 'Cenapyme: Impulsa el emprendimiento',
        'pagina' => 28,
        'pdf'    => '192_ART' . $revista_num . '_6.pdf'
    ),
    array(
        'titulo' => 'InnovaUNAM Social: Incubadora de empresas de innovación social',
        'pagina' => 35,
        'pdf'    => '192_ART' . $revista_num . '_7.pdf'
    ),
    array(
        'titulo' => 'InnovaUNAM Unidad Artes y Diseño',
        'pagina' => 40,
        'pdf'    => '192_ART' . $revista_num . '_8.pdf'
    ),
    array(
        'titulo' => 'New England: a hub for education, innovation, and entrepreneurship',
        'pagina' => 45,
        'pdf'    => '192_ART' . $revista_num . '_9.pdf'
    ),
    array(
        'titulo' => 'El momento emprendedor universitario desde la FCA de la UACh',
        'pagina' => 49,
        'pdf'    => '192_ART' . $revista_num . '_10.pdf'
    ),
    array(
        'titulo' => 'Proova Foods emprende con visión de valor compartido desde la ENES-UNAM Unidad León',
        'pagina' => 54,
        'pdf'    => '192_ART' . $revista_num . '_11.pdf'
    )
);

// ---------------------------------------------------------------------------
// ESCANEO DINÁMICO DE IMÁGENES
// ---------------------------------------------------------------------------
$imgDir   = 'img/';
$patterns = array(
    $imgDir . '*.jpg',
    $imgDir . '*.JPG',
    $imgDir . '*.jpeg',
    $imgDir . '*.png',
    $imgDir . '*.PNG'
);

$pages = array();
foreach ($patterns as $pattern) {
    $found = glob($pattern);
    if ($found !== false) {
        $pages = array_merge($pages, $found);
    }
}

natsort($pages);
$pages      = array_values($pages);
$totalPages = count($pages);
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
    <title>Emprendedores</title>

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Playfair+Display:ital,wght@1,600;1,700;1,800;1,900&family=Montserrat:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/twitter-bootstrap/3.4.1/css/bootstrap.min.css">

    <link rel="stylesheet" href="css/header.css">
    <link rel="stylesheet" href="css/prestige.css">
</head>
<body>

    <!-- CAPA ANTI-COPIA -->
    <div id="copy-shield" aria-hidden="true"></div>

    <!-- PRELOADER -->
    <div id="preloader">
        <div class="pl-center">
            <div class="pl-diamond"></div>
            <span class="pl-sub">Revista</span>
            <span class="pl-title">EMPRENDEDORES</span>
            <div class="pl-bar"><span class="pl-bar__fill"></span></div>
        </div>
    </div>

    <?php include 'header.php'; ?>

    <!-- ESCENARIO -->
    <main id="stage">
        <div id="zoom-wrap">
            <!-- ► StPageFlip: el contenedor #magazine recibe las páginas directamente -->
            <div id="magazine">
                <?php if ($totalPages > 0): ?>
                    <?php foreach ($pages as $i => $img): ?>
                    <?php
                        // Las primeras 3 páginas (portada + spread inicial) cargan
                        // de inmediato (eager). El resto usa lazy nativo para que
                        // navegadores de gama media (Android) no agoten la RAM al
                        // intentar decodificar las 122 imágenes a la vez.
                        $eager = ($i < 3);
                    ?>
                    <div class="pg" data-pg="<?php echo ($i + 1); ?>">
                        <img src="<?php echo htmlspecialchars($img); ?>"
                             alt="Página <?php echo ($i + 1); ?>"
                             class="pg-img" draggable="false"
                             decoding="async"
                             loading="<?php echo $eager ? 'eager' : 'lazy'; ?>" />
                    </div>
                    <?php endforeach; ?>
                <?php else: ?>
                    <div class="pg pg--void">
                        <p>Sin imágenes en <code>/img/</code></p>
                    </div>
                <?php endif; ?>
            </div>
        </div>
    </main>

    <!-- ================================================================ -->
    <!-- TOOLBAR: ← | Inicio | Zoom | Pág | ★ | Buscar | Índice | →     -->
    <!-- ================================================================ -->
    <nav id="toolbar">

        <button id="bt-prev" class="bt bt--nav" aria-label="Anterior" title="Anterior">
            <span class="bt-chevron bt-chevron--l"></span>
        </button>

        <button id="bt-first" class="bt bt--act" aria-label="Inicio" title="Primera página">
            <svg class="bt-svg" viewBox="0 0 20 20" fill="none" width="17" height="17">
                <line x1="4" y1="4" x2="4" y2="16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                <polyline points="15,4 8,10 15,16" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
        </button>

        <button id="bt-zoom" class="bt bt--act" aria-label="Zoom" title="Zoom">
            <svg class="bt-svg" viewBox="0 0 20 20" fill="none" width="17" height="17">
                <circle cx="8.5" cy="8.5" r="5.8" stroke="currentColor" stroke-width="1.4"/>
                <line x1="13" y1="13" x2="18" y2="18" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
                <line x1="6" y1="8.5" x2="11" y2="8.5" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"/>
                <line class="zoom-v" x1="8.5" y1="6" x2="8.5" y2="11" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"/>
            </svg>
        </button>

        <div class="bt-counter">
            <span id="pg-now" class="bt-counter__n">1</span>
            <span class="bt-counter__sep">/</span>
            <span id="pg-max" class="bt-counter__n"><?php echo $totalPages; ?></span>
        </div>

        <!-- ► Marcador de página -->
        <button id="bt-bookmark" class="bt bt--act" aria-label="Marcar página" title="Marcar esta página">
            <svg class="bt-svg" viewBox="0 0 20 20" fill="none" width="17" height="17">
                <path id="bk-path" d="M5 2h10v16l-5-3.5L5 18V2z" stroke="currentColor" stroke-width="1.4" fill="none" stroke-linejoin="round"/>
            </svg>
        </button>

        <button id="bt-search" class="bt bt--act" aria-label="Buscar página" title="Ir a página">
            <svg class="bt-svg" viewBox="0 0 20 20" fill="none" width="17" height="17">
                <circle cx="8.5" cy="8.5" r="5.8" stroke="currentColor" stroke-width="1.3"/>
                <line x1="13" y1="13" x2="18" y2="18" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
            </svg>
        </button>

        <button id="bt-index" class="bt bt--act" aria-label="Índice" title="Índice de contenido">
            <svg class="bt-svg" viewBox="0 0 20 20" fill="none" width="17" height="17">
                <line x1="3" y1="5" x2="5" y2="5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                <line x1="8" y1="5" x2="17" y2="5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
                <line x1="3" y1="10" x2="5" y2="10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                <line x1="8" y1="10" x2="17" y2="10" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
                <line x1="3" y1="15" x2="5" y2="15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                <line x1="8" y1="15" x2="17" y2="15" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
            </svg>
        </button>

        <button id="bt-next" class="bt bt--nav" aria-label="Siguiente" title="Siguiente">
            <span class="bt-chevron bt-chevron--r"></span>
        </button>

    </nav>

    <!-- ================================================================ -->
    <!-- PANEL DE BÚSQUEDA                                                -->
    <!-- ================================================================ -->
    <div id="search-panel" class="spanel" aria-hidden="true">
        <div class="spanel__head">
            <span class="spanel__title">Ir a página</span>
            <button id="sp-close" class="spanel__close" aria-label="Cerrar">&times;</button>
        </div>
        <!-- ► Input: visible solo en desktop (oculto en móvil vía CSS) -->
        <div class="spanel__body">
            <div class="spanel__input-row">
                <input type="number" id="sp-input" class="spanel__input"
                       min="1" max="<?php echo $totalPages; ?>"
                       placeholder="1 – <?php echo $totalPages; ?>"
                       inputmode="numeric" />
                <button id="sp-go" class="spanel__go">Ir</button>
            </div>
        </div>
        <div class="spanel__grid-wrap">
            <div id="sp-grid" class="spanel__grid">
                <?php foreach ($pages as $i => $img): ?>
                <button class="sp-thumb" data-pg="<?php echo ($i + 1); ?>" title="Página <?php echo ($i + 1); ?>">
                    <img src="<?php echo htmlspecialchars($img); ?>"
                         alt="<?php echo ($i + 1); ?>"
                         class="sp-thumb__img" loading="lazy" draggable="false" />
                    <span class="sp-thumb__num"><?php echo ($i + 1); ?></span>
                    <!-- ► Indicador de marcador (se activa vía JS) -->
                    <span class="sp-thumb__bk" aria-hidden="true">★</span>
                </button>
                <?php endforeach; ?>
            </div>
        </div>
    </div>

    <!-- ================================================================ -->
    <!-- PANEL DE ÍNDICE                                                  -->
    <!-- ================================================================ -->
    <div id="index-panel" class="ipanel" aria-hidden="true">
        <div class="ipanel__head">
            <span class="ipanel__title">Índice · N.° <?php echo $revista_num; ?></span>
            <button id="ip-close" class="ipanel__close" aria-label="Cerrar">&times;</button>
        </div>
        <div class="ipanel__list">
            <?php foreach ($indice as $idx => $sec): ?>
            <div class="ipanel__item">
                <button class="ipanel__link" data-pg="<?php echo $sec['pagina']; ?>">
                    <span class="ipanel__num"><?php echo ($idx + 1); ?></span>
                    <span class="ipanel__text">
                        <span class="ipanel__sec-title"><?php echo htmlspecialchars($sec['titulo']); ?></span>
                        <span class="ipanel__sec-page">Pág. <?php echo $sec['pagina']; ?></span>
                    </span>
                </button>
                <a href="pdf/<?php echo htmlspecialchars($sec['pdf']); ?>"
                   class="ipanel__dl"
                   target="_blank" rel="noopener" download
                   title="Descargar sección">
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                        <path d="M8 2v9M8 11L4.5 7.5M8 11l3.5-3.5M2 14.5h12" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    <span>PDF</span>
                </a>
            </div>
            <?php endforeach; ?>
        </div>
    </div>

    <!-- OVERLAY COMPARTIDO -->
    <div id="panel-overlay" class="panel-overlay" aria-hidden="true"></div>

    <!-- BADGE ZOOM -->
    <div id="zoom-tip" aria-hidden="true">
        <span>ZOOM ACTIVO</span>
        <small>Arrastra para explorar · doble toque para alejar</small>
    </div>

    <!-- ════════════════════════════════════════════════════════════════
         JS LIBRARIES — Todas MIT-licensed, libres para uso comercial.
         Se cargan LOCALMENTE (más rápido y robusto en móvil / Android,
         sin depender de que el CDN esté disponible). Si por algún motivo
         el archivo local faltara, hay un fallback al CDN.
         ════════════════════════════════════════════════════════════════ -->
    <script src="js/jquery.min.js"></script>
    <script>
        // Fallback a CDN si jQuery local no cargó
        window.jQuery || document.write('<script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/1.12.4/jquery.min.js"><\/script>');
    </script>

    <!-- StPageFlip v2.0.7 — MIT License -->
    <script src="js/page-flip.browser.min.js"></script>
    <script>
        // Fallback a CDN si StPageFlip local no cargó
        window.St || document.write('<script src="https://cdn.jsdelivr.net/npm/page-flip@2.0.7/dist/js/page-flip.browser.min.js"><\/script>');
    </script>

    <script>
        var CF = {
            total: <?php echo (int)$totalPages; ?>,
            num:   <?php echo (int)$revista_num; ?>
        };
    </script>
    <script src="js/reader.js"></script>

</body>
</html>
