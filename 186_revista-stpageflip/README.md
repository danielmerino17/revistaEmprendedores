# Revista Emprendedores — Visor Digital (StPageFlip Edition)

**100% legal para distribución comercial y modelo de suscripción.**

---

## 📋 Resumen

Este es el visor digital de la **Revista Emprendedores** de la Facultad de Contaduría y Administración (FCA) de la UNAM, migrado de Turn.js v3 (licencia BSD non-commercial) a **StPageFlip 2.0.7** (licencia MIT).

### ¿Por qué la migración?

| Aspecto | Turn.js v3 (antes) | StPageFlip 2.0.7 (ahora) |
|---|---|---|
| **Licencia** | BSD non-commercial | ✅ **MIT** |
| **Uso comercial** | ❌ Prohibido sin compra | ✅ **Permitido** |
| **Mantenimiento** | Abandonado (2015) | Activo |
| **Mobile support** | Bueno | ✅ **Excelente** |
| **Dependencias** | jQuery requerido | ✅ **Sin dependencias** |
| **Tamaño** | ~36 KB | ~50 KB |

---

## 🏗️ Estructura

```
revista-emprendedores/
├── index.php              ◄ Genera HTML dinámico (escanea /img/)
├── header.php             ◄ Cabecera institucional
├── NOTICES.txt            ◄ Atribuciones de licencias (REQUERIDO)
├── README.md              ◄ Este documento
├── css/
│   ├── header.css         ◄ Estilos del header
│   └── prestige.css       ◄ Estilos del visor + StPageFlip
├── js/
│   ├── jquery.min.js          ◄ jQuery 1.12.4 (local)
│   ├── page-flip.browser.min.js ◄ StPageFlip 2.0.7 (local)
│   └── reader.js          ◄ Lógica del visor
├── img/
│   ├── 219_Emprendedores_page-0001.jpg ... 0122.jpg (122 páginas)
│   └── diseno/            ◄ Logos UNAM, FCA, Emprendedores + fondo
└── pdf/
    └── emprendedores219_1.pdf ... _19.pdf (19 secciones descargables)
```

> **Nota:** Las librerías (jQuery y StPageFlip) se sirven **localmente** desde
> `/js/` para máxima velocidad y para que el visor funcione aunque el
> dispositivo no pueda alcanzar el CDN. Si un archivo local faltara, hay un
> fallback automático al CDN en `index.php`.

---

## ⚙️ Configuración

### Cambiar de edición

Editar **`index.php`**, líneas 17-19:

```php
$revista_num = 219;   // ► Cambiar al nuevo número
```

Y actualizar el array `$indice` (líneas 27-130) con las nuevas secciones.

### Subir nuevas páginas

1. Borrar las imágenes anteriores de `/img/`
2. Subir las nuevas imágenes en formato `NUM_Emprendedores_page-XXXX.jpg`
3. Subir los nuevos PDFs en formato `emprendedoresNUM_SECCION.pdf`

El sistema escaneará automáticamente las imágenes — no requiere configuración manual de páginas.

---

## ✨ Funcionalidades

✅ **Flipbook realista** con animación de volteo (StPageFlip)
✅ **Portada/contraportada en single** (en desktop); resto en double
✅ **Transición suave portrait↔landscape** al redimensionar
✅ **Zoom 3 niveles** (normal / 1.5x / 2.5x) con arrastrar para explorar
✅ **Búsqueda** (Ctrl+F): ir a página por número o miniatura
✅ **Índice** con navegación directa a secciones + descarga PDF
✅ **Marcadores** persistentes en localStorage (por edición)
✅ **Mobile responsive** (portrait/landscape)
✅ **Gestos táctiles**: swipe izquierda/derecha
✅ **Teclado**: flechas, Home, End, Esc
✅ **Rueda del mouse**: scroll para avanzar/retroceder
✅ **Pre-loading inteligente** con decode garantizado en GPU
✅ **Warmup en idle time** (no bloquea interacción)
✅ **Anti-copia**: bloquea Ctrl+S, Ctrl+P, Ctrl+C, PrintScreen, click derecho

---

## 🚀 Deploy

### Requisitos del servidor
- PHP 5.3 o superior
- Apache, Nginx u otro servidor web
- Soporte para JavaScript moderno en el navegador del usuario

### Pasos
1. Copiar todo el directorio al servidor web
2. Asegurar permisos de lectura en `/img/` y `/pdf/`
3. Acceder a `index.php` desde un navegador
4. ✅ Listo

---

## 📜 Cumplimiento Legal — Distribución Comercial

### ✅ Todas las dependencias son MIT u OFL (permisivas)

| Componente | Licencia | Compatible con uso comercial |
|---|---|---|
| **StPageFlip 2.0.7** | MIT | ✅ Sí |
| **jQuery 1.12.4** | MIT | ✅ Sí |
| **Bootstrap 3.4.1** | MIT | ✅ Sí |
| **Google Fonts** (Playfair, Cormorant, Montserrat) | OFL 1.1 | ✅ Sí |

### Obligaciones para distribución
1. ✅ Mantener archivo `NOTICES.txt` en el directorio raíz
2. ✅ Preservar las cabeceras de copyright en los archivos CSS/JS
3. ❌ **NO hay** obligación de compartir código fuente
4. ❌ **NO hay** regalías ni licencias por usuario

### Modelos de distribución permitidos
- ✅ Venta directa (un solo pago)
- ✅ Suscripción mensual/anual
- ✅ Pay-per-issue (pago por edición)
- ✅ Bundling con otros productos
- ✅ White-label (cliente final renombra el producto)

---

## 🔧 Mantenimiento

### Actualizar StPageFlip
La librería se carga vía CDN (jsDelivr). Para actualizar la versión, editar `index.php`:

```html
<script src="https://cdn.jsdelivr.net/npm/page-flip@X.Y.Z/dist/js/page-flip.browser.min.js"></script>
```

Reemplazar `2.0.7` por la nueva versión.

### Hospedaje local (opcional)
Si prefieres no depender del CDN:

1. Descargar de https://cdn.jsdelivr.net/npm/page-flip@2.0.7/dist/js/page-flip.browser.min.js
2. Guardar en `js/page-flip.browser.min.js`
3. En `index.php` cambiar el `src` a `js/page-flip.browser.min.js`

---

## 🧪 Compatibilidad de Navegadores

✅ **Chrome 90+**, **Firefox 88+**, **Safari 14+**, **Edge 90+**
✅ **iOS Safari 12+**, **Chrome Mobile**, **Samsung Internet**

⚠️ IE 11 no es soportado oficialmente (StPageFlip requiere ES6+ y CSS transforms 3D).

---

## 📞 Soporte

Para problemas técnicos con el visor:
- Issues de StPageFlip: https://github.com/Nodlik/StPageFlip/issues
- Documentación: https://nodlik.github.io/StPageFlip/

Para contenido editorial:
- FCA UNAM: https://www.fca.unam.mx/

---

**Versión del visor**: 2.0 (StPageFlip Edition)
**Última actualización**: Mayo 2026
**Licencia del visor**: Personalizada (consultar términos institucionales FCA UNAM)
