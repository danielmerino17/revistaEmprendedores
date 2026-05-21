<?php
// Simulación de la base de datos de artículos para mantener la lógica de iteración limpia.
// No alteres la estructura de este array si vas a conectarlo a una BD, 
// solo reemplázalo con tu fetch(PDO::FETCH_ASSOC).
$revista_secciones = [
    "ESTRATEGIA EN LA ORGANIZACIÓN" => [
        ["autores" => "López, A., & Torres, S.", "paginas" => "26-40"]
    ],
    "SOSTENIBILIDAD (SOCIEDAD, ECONOMÍA Y AMBIENTE)" => [
        ["autores" => "Méndez, R.", "paginas" => "41-55"]
    ],
    "TALENTO HUMANO" => [
        ["autores" => "Rodríguez, P.", "paginas" => "56-70"]
    ],
    "TECNOLOGÍA Y COMPETITIVIDAD" => [
        ["autores" => "Sánchez, H., & Ruiz, F.", "paginas" => "71-85"]
    ],
    "INNOVACIÓN Y DESARROLLO" => [
        ["autores" => "Villanueva, K.", "paginas" => "86-100"]
    ],
    "ENTORNO ECONÓMICO" => [
        ["autores" => "Cárdenas, L.", "paginas" => "101-115"]
    ],
    "FINANZAS Y CONTABILIDAD" => [
        ["autores" => "Ortega, G.", "paginas" => "116-130"]
    ],
    "EMPRENDIMIENTO" => [
        ["autores" => "Navarro, J.", "paginas" => "131-145"]
    ],
    "MARKETING" => [
        ["autores" => "Gómez, E.", "paginas" => "146-160"]
    ],
    "NEGOCIOS INTERNACIONALES" => [
        ["autores" => "Morales, R.", "paginas" => "161-175"]
    ],
    "CONSULTORÍA LEGAL Y FISCAL" => [
        ["autores" => "Zúñiga, A.", "paginas" => "176-190"]
    ],
    "VINCULACIÓN EMPRESARIAL" => [
        ["autores" => "Paredes, V.", "paginas" => "191-205"]
    ],
    "DESPUÉS DEL TRABAJO" => [
        ["autores" => "Castillo, M.", "paginas" => "206-220"]
    ]
];
?>

<style>
    /* ============================
       ESTILOS DEL CONTENIDO PRINCIPAL
       ============================ */
    .magazine-wrapper {
        max-width: 1200px;
        margin: 40px auto;
        padding: 0 5%;
        display: flex;
        gap: 50px;
        align-items: flex-start;
        font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
    }

    /* --- SIDEBAR IZQUIERDO --- */
    .magazine-sidebar {
        flex: 0 0 320px; /* Ancho fijo para el sidebar */
        position: sticky;
        top: 20px; /* Queda fijo al hacer scroll */
    }

    .cover-image {
        width: 100%;
        border-radius: 8px;
        box-shadow: 0 8px 20px rgba(0,0,0,0.15);
        margin-bottom: 20px;
        transition: transform var(--transition-speed);
    }

    .cover-image:hover {
        transform: translateY(-5px);
    }

    .magazine-info h2 {
        font-size: 1.2rem;
        color: #2d3748;
        margin-bottom: 5px;
    }

    .magazine-info p {
        color: #718096;
        font-size: 0.95rem;
        margin-bottom: 20px;
    }

    .btn-main-pdf {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        width: 100%;
        background-color: var(--active-red, #b30000);
        color: white;
        padding: 15px;
        text-decoration: none;
        font-weight: bold;
        border-radius: 6px;
        font-size: 1.1rem;
        transition: background-color var(--transition-speed), transform 0.1s;
        box-shadow: 0 4px 6px rgba(179, 0, 0, 0.2);
    }

    .btn-main-pdf:hover {
        background-color: #8a0000;
    }

    .btn-main-pdf:active {
        transform: scale(0.98);
    }

    .about-magazine {
        margin-top: 40px;
        border-top: 1px solid #e2e8f0;
        padding-top: 20px;
    }

    .about-magazine h3 {
        color: #a0aec0;
        font-size: 1.4rem;
        font-weight: 300;
        margin-bottom: 15px;
    }

    .about-magazine p {
        color: #4a5568;
        font-size: 0.95rem;
        line-height: 1.6;
    }

    /* --- CONTENIDO DERECHO (ARTÍCULOS) --- */
    .magazine-content {
        flex: 1;
        background: #ffffff;
        padding: 30px 40px;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.03);
    }

    .section-category {
        margin-bottom: 40px;
    }

    .category-title {
        border-left: 5px solid var(--active-red, #b30000);
        padding-left: 15px;
        font-size: 1.1rem;
        color: #2d3748;
        font-weight: 700;
        text-transform: uppercase;
        margin-bottom: 25px;
        background: #f8f9fa; /* Fondo muy sutil como en el video */
        padding-top: 8px;
        padding-bottom: 8px;
    }

    .article-item {
        margin-bottom: 20px;
        padding-left: 20px;
    }

    .article-authors {
        font-size: 1.05rem;
        color: #2d3748;
        margin-bottom: 8px;
    }

    .article-meta {
        display: flex;
        align-items: center;
        gap: 15px;
        font-size: 0.9rem;
        color: #718096;
    }

    /* Botones de Artículo */
    .btn-pdf-small {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        background-color: var(--active-red, #b30000);
        color: white;
        padding: 4px 10px;
        border-radius: 4px;
        text-decoration: none;
        font-weight: 600;
        font-size: 0.85rem;
        transition: background-color 0.2s;
    }

    .btn-pdf-small:hover {
        background-color: #8a0000;
    }

    .btn-xml {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        color: #718096;
        text-decoration: none;
        font-size: 0.85rem;
        transition: color 0.2s;
    }

    .btn-xml:hover {
        color: var(--unam-blue, #1a3052);
    }

    /* Iconos SVG en línea (Ligeros y sin dependencias) */
    .icon {
        width: 16px;
        height: 16px;
        fill: currentColor;
    }

    /* --- RESPONSIVE --- */
    @media (max-width: 900px) {
        .magazine-wrapper {
            flex-direction: column;
        }
        .magazine-sidebar {
            flex: none;
            width: 100%;
            position: relative;
            top: 0;
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
        }
        .cover-image {
            max-width: 400px;
        }
        .magazine-content {
            padding: 20px;
            width: 100%;
        }
    }
</style>

<main class="magazine-wrapper">
    
    <aside class="magazine-sidebar">
        <img src="https://via.placeholder.com/320x450/1a3052/ffffff?text=Portada+Revista" alt="Portada Vol 15 Num 2" class="cover-image">
        
        <div class="magazine-info">
            <h2>Vol. 15 Núm. 2 (2026)</h2>
            <p>Publicado: 2026-02-18</p>
        </div>

        <a href="ruta-al-pdf-completo.pdf" class="btn-main-pdf">
            <svg class="icon" viewBox="0 0 24 24"><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>
            NÚMERO COMPLETO (PDF)
        </a>

        <div class="about-magazine">
            <h3>Acerca de la revista</h3>
            <p>La revista <strong>Emprendedores UNAM</strong> es una publicación académica de la Facultad de Contaduría y Administración que busca difundir investigaciones originales, ensayos y casos de estudio relacionados con el emprendimiento, la innovación y la gestión empresarial en el contexto mexicano e internacional.</p>
        </div>
    </aside>

    <section class="magazine-content">
        
        <?php
        // LÓGICA DE ITERACIÓN: No modificamos la estructura básica del loop,
        // simplemente recorremos el arreglo preparado.
        foreach ($revista_secciones as $categoria => $articulos) {
            echo '<div class="section-category">';
            echo '<h3 class="category-title">' . htmlspecialchars($categoria) . '</h3>';
            
            foreach ($articulos as $articulo) {
                ?>
                <article class="article-item">
                    <div class="article-authors"><?= htmlspecialchars($articulo['autores']); ?></div>
                    <div class="article-meta">
                        <span class="pages"><?= htmlspecialchars($articulo['paginas']); ?></span>
                        
                        <a href="#" class="btn-pdf-small">
                            <svg class="icon" viewBox="0 0 24 24"><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>
                            PDF
                        </a>
                        
                        <a href="#" class="btn-xml">
                            <svg class="icon" viewBox="0 0 24 24"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg>
                            XML
                        </a>
                    </div>
                </article>
                <?php
            }
            
            echo '</div>'; // Fin section-category
        }
        ?>

    </section>
</main>

<?php
// Incluimos el footer
?>