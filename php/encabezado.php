<?php
// 1. Aquí controlas TODO el menú. Para agregar un botón nuevo, solo añade una línea a esta lista.
// Formato: 'id_url' => ['titulo' => 'TEXTO DEL BOTÓN', 'archivo' => 'nombre_del_archivo.php']
$menu_items = [
    'mas_reciente'    => ['titulo' => 'EL MÁS RECIENTE',   'archivo' => '´mas_reciente.php'],
    'historico'       => ['titulo' => 'HISTÓRICO',         'archivo' => 'historico.php'],
    'tematicas'       => ['titulo' => 'TEMÁTICAS',         'archivo' => 'tematicas.php'],
    'podcasts'        => ['titulo' => 'PODCASTS',          'archivo' => 'podcasts.php'],
    'suscripcion'     => ['titulo' => 'SUSCRIPCIÓN',       'archivo' => 'suscripcion.php'],
    '10_de_10'        => ['titulo' => '10 DE 10',          'archivo' => '10_de_10.php'],
    'mp4'             => ['titulo' => 'MP4',               'archivo' => 'mp4.php'],
    'las_pyme_hablan' => ['titulo' => 'LAS PYME HABLAN',   'archivo' => 'pyme.php'],
    'buzon'           => ['titulo' => 'BUZÓN',             'archivo' => 'buzon.php'],
];

// 2. Lógica para saber en qué página estamos (No necesitas tocar esto)
$page = $_GET['page'] ?? 'mas_reciente';

// Si alguien escribe una URL que no existe, lo mandamos a "mas_reciente"
if (!array_key_exists($page, $menu_items)) {
    $page = 'mas_reciente'; 
}

$current_page = $page;
$content_file = __DIR__ . '/' . $menu_items[$page]['archivo'];
?>

<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Emprendedores UNAM</title>
    <style>
        :root {
            /* Colores Institucionales y de Diseño */
            --unam-blue: #1a3052; /* Azul marino institucional */
            --unam-gold: #d4af37; /* Dorado elegante para acentos */
            --nav-bg: #000000;
            --nav-text: #ffffff;
            --active-red: #b30000;
            --hover-bg: rgba(255, 255, 255, 0.05);
            --transition-speed: 0.3s;
        }

        *,
        *::before,
        *::after {
            box-sizing: border-box;
        }

        html,
        body {
            min-height: 100%;
        }

        body {
            display: flex;
            flex-direction: column;
            min-height: 100vh;
            margin: 0;
            font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
            background-color: #f4f4f4; /* Fondo de prueba */
        }

        .page-content {
            flex: 1;
            max-width: 1200px;
            margin: 30px auto;
            padding: 0 5%;
        }

        /* ============================
           TOP BAR (Azul Marino)
           ============================ */
        .header-top {
            background-color: var(--unam-blue);
            padding: 15px 5%;
            display: flex;
            align-items: center;
            color: white;
            position: relative;
            z-index: 20;
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
        }

        .header-logos {
            display: flex;
            align-items: center;
            gap: 15px;
        }

        /* Espacios para los logos */
        .logo-placeholder {
            width: 60px;
            height: 65px;
            background: rgba(255, 255, 255, 0.1);
            border: 1px dashed rgba(255, 255, 255, 0.4);
            border-radius: 4px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 10px;
            color: rgba(255, 255, 255, 0.7);
            text-align: center;
            transition: all var(--transition-speed);
        }

        .fca-logo-unam, .fca-logo-fca {
            height: 100px; 
            width: auto;
            flex-shrink: 0;
            transition: height 0.35s ease;
        }

        .logo-placeholder:hover {
            background: rgba(255, 255, 255, 0.2);
        }

        .header-separator {
            width: 1px;
            height: 60px;
            background-color: rgba(255, 255, 255, 0.3);
            margin: 0 25px;
        }

        .header-title {
            font-size: 1.8rem;
            font-weight: 300;
            letter-spacing: 1.2px;
            color: #ffffff;
        }

        /* ============================
           NAV BAR (Negra)
           ============================ */
        .main-nav {
            background-color: var(--unam-blue);
            position: relative;
            z-index: 10;
            box-shadow: 0 4px 6px rgba(0,0,0,0.3);
        }

        .nav-list {
            display: flex;
            list-style: none;
            justify-content: center;
            flex-wrap: wrap;
            max-width: 1200px;
            margin: 0 auto;
            padding: 0;
        }

        .nav-item {
            flex-grow: 1;
            text-align: center;
        }

        .nav-link {
            display: block;
            padding: 16px 12px;
            color: var(--nav-text);
            text-decoration: none;
            font-size: 0.85rem;
            font-weight: 700;
            letter-spacing: 0.5px;
            text-transform: uppercase;
            transition: all var(--transition-speed) cubic-bezier(0.4, 0, 0.2, 1);
            position: relative;
            overflow: hidden;
            user-select: none;
        }

        /* Efecto Hover Elegante con Dorado */
        .nav-link:hover:not(.active) {
            background-color: var(--hover-bg);
            color: var(--unam-gold);
            text-shadow: 0 0 8px rgba(212, 175, 55, 0.3);
        }

        .nav-link::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 50%;
            width: 0;
            height: 3px;
            background-color: #ffffff;
            transition: width var(--transition-speed) ease, left var(--transition-speed) ease;
        }

        .nav-link:hover:not(.active)::after {
            width: 100%;
            left: 0;
        }

        /* Estado Activo (Resaltado Rojo) */
        .nav-link.active {
            background-color: var(--unam-gold);
            color: white;
            box-shadow: 0 0 15px rgba(176, 170, 3, 0.6);
        }

        /* Animación tipo "Press" (Onclick) */
        .nav-link:active {
            transform: scale(0.94);
        }

        /* Efecto Ripple (Ondulación premium) */
        .ripple-effect {
            position: absolute;
            background: rgba(255, 255, 255, 0.4);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple-anim 0.6s linear;
            pointer-events: none;
        }

        @keyframes ripple-anim {
            to {
                transform: scale(3);
                opacity: 0;
            }
        }

        /* ============================
           RESPONSIVE DESIGN (Móvil)
           ============================ */
        .mobile-toggle {
            display: none;
            width: 100%;
            padding: 15px;
            background: #111;
            color: white;
            border: none;
            text-align: center;
            font-size: 1.1rem;
            font-weight: bold;
            cursor: pointer;
            text-transform: uppercase;
            letter-spacing: 1px;
            transition: background var(--transition-speed);
        }

        .mobile-toggle:hover {
            background: #222;
        }

        @media (max-width: 1024px) {
            .nav-link {
                font-size: 0.75rem;
                padding: 15px 8px;
            }
        }

        @media (max-width: 768px) {
            .header-top {
                flex-direction: column;
                text-align: center;
                padding: 20px;
            }
            .header-separator {
                width: 80%;
                height: 1px;
                margin: 15px 0;
            }
            .header-title {
                font-size: 1.5rem;
            }
            .nav-list {
                flex-direction: column;
                display: none; /* Oculto por defecto en móvil */
                max-height: 0;
                overflow: hidden;
                transition: max-height 0.4s ease-out;
            }
            .nav-list.show {
                display: flex;
                max-height: 1000px; /* Suficiente para expandir */
                transition: max-height 0.5s ease-in;
            }
            .nav-item {
                border-bottom: 1px solid #222;
            }
            .mobile-toggle {
                display: block;
            }
            .nav-link::after {
                display: none; /* Quitar línea inferior en móvil */
            }
            .nav-link:hover:not(.active) {
                border-left: 4px solid var(--unam-gold);
                padding-left: 16px; /* Compensar el borde */
            }
        }
    </style>
</head>
<body>

    <header class="institucional-header">
        <div class="header-top">
            <div class="header-logos">
                <img src="img/unam_escudo.png" alt="UNAM" class="fca-logo-unam">
                <img src="img/fca_logo.png" alt="FCA" class="fca-logo-fca">
            </div>
            <div class="header-separator"></div>
            <h1 class="header-title">EMPRENDEDORES UNAM</h1>
        </div>

        <nav class="main-nav">
            <button class="mobile-toggle" id="menuToggle">☰ Menú</button>
            <ul class="nav-list" id="navList">
                
                <?php foreach ($menu_items as $id => $datos): ?>
                    <li class="nav-item">
                        <a href="?page=<?= $id ?>" class="nav-link <?= ($current_page === $id) ? 'active' : '' ?>">
                            <?= htmlspecialchars($datos['titulo']) ?>
                        </a>
                    </li>
                <?php endforeach; ?>

            </ul>
        </nav>
    </header>

    <!-- <main class="page-content">
        <?php
            if (file_exists($content_file)) {
                include $content_file;
            } else {
                echo '<p>Contenido no disponible.</p>';
            }
        ?>
    </main> -->

    <script>
        document.addEventListener('DOMContentLoaded', () => {
            // Lógica del Menú Hamburguesa (Móviles)
            const menuToggle = document.getElementById('menuToggle');
            const navList = document.getElementById('navList');

            if(menuToggle) {
                menuToggle.addEventListener('click', () => {
                    navList.classList.toggle('show');
                });
            }

            // Animación Ripple y "Press" en los enlaces de navegación
            const navLinks = document.querySelectorAll('.nav-link');
            
            navLinks.forEach(link => {
                link.addEventListener('click', function(e) {
                    let ripple = document.createElement('span');
                    ripple.classList.add('ripple-effect');
                    
                    let rect = this.getBoundingClientRect();
                    let diameter = Math.max(rect.width, rect.height);
                    let radius = diameter / 2;
                    
                    ripple.style.width = ripple.style.height = `${diameter}px`;
                    ripple.style.left = `${e.clientX - rect.left - radius}px`;
                    ripple.style.top = `${e.clientY - rect.top - radius}px`;
                    
                    this.appendChild(ripple);
                    
                    setTimeout(() => {
                        ripple.remove();
                    }, 600);
                });
            });
        });
    </script>
</body>
</html>