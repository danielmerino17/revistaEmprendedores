<?php
// footer.php - Rework para Emprendedores UNAM
?>
<style>
        :root {
            /* Paleta de colores institucionales y complementarios */
            --unam-blue: #1a3052;
            --unam-gold: #d4af37;
            --accent-red: #b30000;
            --footer-bg: #f8f9fa;
            --text-main: #4a5568;
            --text-light: #718096;
            --border-color: #e2e8f0;
            --transition-speed: 0.3s;
        }

        /* Estilos base para el footer */
        .institucional-footer {
            background-color: var(--footer-bg);
            color: var(--text-main);
            font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
            position: relative;
            border-top: 3px solid var(--unam-gold); /* Toque elegante */
            padding-top: 20px;
        }

        .footer-container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 5%;
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            gap: 40px;
        }

        /* ============================
           COLUMNAS DEL FOOTER
           ============================ */
        .footer-col {
            flex: 1 1 300px;
        }

        /* Columna 1: Marca */
        .brand-col .footer-logo-wrap {
            display: flex;
            align-items: center;
            gap: 15px;
            margin-bottom: 20px;
        }

        .brand-col .circle-logo {
            width: 45px;
            height: 45px;
            border: 2px solid var(--accent-red);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 0.7rem;
            font-weight: bold;
            color: var(--accent-red);
            letter-spacing: 1px;
            transition: all var(--transition-speed) ease;
        }

        .brand-col .brand-title {
            color: var(--accent-red);
            font-size: 1.2rem;
            font-weight: 700;
            letter-spacing: 0.5px;
        }

        .brand-col:hover .circle-logo {
            background-color: var(--accent-red);
            color: white;
            box-shadow: 0 4px 10px rgba(179, 0, 0, 0.2);
        }

        .brand-col p {
            line-height: 1.6;
            font-size: 0.95rem;
            color: var(--text-main);
        }

        /* Títulos de las columnas 2 y 3 */
        .footer-col h4 {
            color: var(--unam-blue); /* Ajuste institucional */
            font-size: 1.1rem;
            font-weight: 700;
            letter-spacing: 1px;
            margin-bottom: 20px;
            text-transform: uppercase;
            position: relative;
            padding-bottom: 10px;
        }

        /* Línea sutil debajo de los títulos */
        .footer-col h4::after {
            content: '';
            position: absolute;
            left: 0;
            bottom: 0;
            width: 40px;
            height: 2px;
            background-color: var(--unam-gold);
            transition: width var(--transition-speed) ease;
        }

        .footer-col:hover h4::after {
            width: 80px;
        }

        /* Columna 2: Suscripción */
        .subscribe-col p {
            margin-bottom: 20px;
            font-size: 0.95rem;
            line-height: 1.5;
        }

        .subscribe-form {
            display: flex;
            box-shadow: 0 2px 5px rgba(0,0,0,0.05);
            border-radius: 4px;
            overflow: hidden;
            transition: box-shadow var(--transition-speed);
        }

        .subscribe-form:focus-within {
            box-shadow: 0 4px 12px rgba(26, 48, 82, 0.15);
        }

        .subscribe-form input {
            flex: 1;
            padding: 12px 15px;
            border: 1px solid var(--border-color);
            border-right: none;
            outline: none;
            font-size: 0.9rem;
            color: var(--text-main);
            transition: border-color var(--transition-speed);
        }

        .subscribe-form input:focus {
            border-color: var(--unam-blue);
        }

        .subscribe-form button {
            background-color: var(--accent-red);
            color: white;
            border: none;
            padding: 0 20px;
            font-weight: 600;
            cursor: pointer;
            transition: background-color var(--transition-speed), transform 0.1s;
        }

        .subscribe-form button:hover {
            background-color: #8a0000;
        }

        .subscribe-form button:active {
            transform: scale(0.96);
        }

        /* Columna 3: Contacto */
        .contact-col p {
            margin-bottom: 12px;
            font-size: 0.95rem;
            line-height: 1.6;
        }

        .contact-col a {
            color: var(--text-main);
            text-decoration: none;
            transition: color var(--transition-speed);
        }

        .contact-col a:hover {
            color: var(--unam-blue);
            text-decoration: underline;
            text-decoration-color: var(--unam-gold);
            text-underline-offset: 4px;
        }

        /* ============================
           BOTTOM BAR
           ============================ */
        .footer-bottom {
            margin-top: 50px;
            border-top: 1px solid var(--border-color);
            padding: 20px 5%;
            background-color: #ffffff;
            font-size: 0.85rem;
            color: var(--text-light);
        }

        .bottom-container {
            max-width: 1200px;
            margin: 0 auto;
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 15px;
        }

        .bottom-links {
            display: flex;
            gap: 20px;
        }

        .bottom-links a {
            color: var(--text-light);
            text-decoration: none;
            transition: color var(--transition-speed);
        }

        .bottom-links a:hover {
            color: var(--unam-blue);
        }

        .cookies-link {
            display: block;
            margin-top: 8px;
            color: #a0aec0;
            text-decoration: none;
            transition: color var(--transition-speed);
        }

        .cookies-link:hover {
            color: var(--unam-blue);
        }

        /* ============================
           RESPONSIVE DESIGN
           ============================ */
        @media (max-width: 768px) {
            .footer-container {
                flex-direction: column;
                gap: 30px;
            }
            .bottom-container {
                flex-direction: column;
                text-align: center;
            }
            .bottom-links {
                justify-content: center;
                flex-wrap: wrap;
            }
            .footer-bottom {
                padding: 25px 5%;
            }
        }
    </style>

    <footer class="institucional-footer">
        <div class="footer-container">
            
            <div class="footer-col brand-col">
                <div class="footer-logo-wrap">
                    <div class="circle-logo">UNAM</div>
                    <div class="brand-title">EMPRENDEDORES UNAM</div>
                </div>
                <p>Publicación académica de la Facultad de Contaduría y Administración, Universidad Nacional Autónoma de México.</p>
            </div>

            <div class="footer-col subscribe-col">
                <h4>SUSCRIPCIÓN</h4>
                <p>Mantente al día con nuestras últimas publicaciones y noticias.</p>
                <form class="subscribe-form" id="newsletterForm">
                    <input type="email" placeholder="Tu correo electrónico" required id="emailInput">
                    <button type="submit">Unirse</button>
                </form>
            </div>

            <div class="footer-col contact-col">
                <h4>CONTACTO</h4>
                <p>Circuito Exterior s/n, Ciudad Universitaria<br>Coyoacán, CP 04510, CDMX, México</p>
                <p>Email: <a href="mailto:revista.emprendedores@fca.unam.mx">revista.emprendedores@fca.unam.mx</a></p>
                <p>Tel: <a href="tel:+525556228332">+52 (55) 5622 8332</a></p>
            </div>

        </div>

        <div class="footer-bottom">
            <div class="bottom-container">
                <div class="copyright-area">
                    <p>© 2026 Universidad Nacional Autónoma de México (UNAM). Todos los derechos reservados.</p>
                    <a href="#" class="cookies-link">Gestionar las cookies o rechazarlas</a>
                </div>
                <div class="bottom-links">
                    <a href="#">Aviso de Privacidad</a>
                    <a href="#">Mapa del Sitio</a>
                    <a href="#">OJS / PKP</a>
                </div>
            </div>
        </div>
    </footer>
    <script>
        document.addEventListener('DOMContentLoaded', () => {
            // Animación sutil al enviar el formulario
            const form = document.getElementById('newsletterForm');
            const btn = form.querySelector('button');

            form.addEventListener('submit', (e) => {
                e.preventDefault(); // Evita recarga para demostración (luego la puedes quitar para PHP)
                
                // Efecto visual interactivo de envío
                const originalText = btn.textContent;
                btn.textContent = 'Enviando...';
                btn.style.backgroundColor = 'var(--unam-gold)';
                btn.style.color = '#000';
                
                setTimeout(() => {
                    btn.textContent = '¡Suscrito!';
                    btn.style.backgroundColor = 'var(--unam-blue)';
                    btn.style.color = '#fff';
                    document.getElementById('emailInput').value = '';
                    
                    // Restaurar botón después de 3 segundos
                    setTimeout(() => {
                        btn.textContent = originalText;
                        btn.style.backgroundColor = '';
                        btn.style.color = '';
                    }, 3000);
                }, 1000);
            });
        });
    </script>