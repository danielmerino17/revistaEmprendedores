# Documentación Técnica de Migración
## Turn.js v3 → StPageFlip 2.0.7

**Proyecto**: Revista Emprendedores FCA UNAM
**Fecha**: Mayo 2026
**Objetivo**: Eliminar restricción de licencia BSD non-commercial de Turn.js

---

## 1. Diferencias Críticas entre Turn.js y StPageFlip

### API de inicialización

**Turn.js** (jQuery plugin):
```javascript
$('#magazine').turn({
    width: 920,
    height: 600,
    display: 'double',
    autoCenter: true,
    when: {
        turning: function(e, page) { /* ... */ },
        turned:  function(e, page) { /* ... */ }
    }
});
```

**StPageFlip** (clase JS pura):
```javascript
const pageFlip = new St.PageFlip(
    document.getElementById('magazine'),
    {
        width: 460, height: 600,
        size: 'fixed',
        showCover: true,
        usePortrait: true,
        flippingTime: 700,
        // ... resto de opciones
    }
);
pageFlip.loadFromHTML(document.querySelectorAll('.pg'));
pageFlip.on('flip', e => { /* e.data = page index 0-based */ });
```

### Manejo de orientación

| Concepto | Turn.js | StPageFlip |
|---|---|---|
| Modo single | `display: 'single'` | `usePortrait: true` |
| Modo double | `display: 'double'` | `usePortrait: false` |
| Portada sola | Manual via lógica | `showCover: true` (automático) |
| Cambio runtime | `.turn('display', 'single')` | Requiere destroy + recreate |

### Navegación

| Acción | Turn.js | StPageFlip |
|---|---|---|
| Página específica (con animación) | `.turn('page', N)` | `.flip(N - 1)` ← **0-based** |
| Página específica (sin animación) | — | `.turnToPage(N - 1)` |
| Siguiente | `.turn('next')` | `.flipNext()` |
| Anterior | `.turn('previous')` | `.flipPrev()` |
| Página actual | `.turn('page')` | `.getCurrentPageIndex() + 1` |
| Total páginas | `.turn('pages')` | `.getPageCount()` |
| Orientación | — | `.getOrientation()` |

### Eventos

| Turn.js | StPageFlip | Nota |
|---|---|---|
| `turning` | (no equivalente directo) | StPageFlip emite `changeState='flipping'` |
| `turned` | `flip` | `e.data` = índice 0-based |
| — | `changeOrientation` | Nuevo: detecta portrait↔landscape |
| — | `changeState` | Estados: `user_fold`, `fold_corner`, `flipping`, `read` |
| — | `init` | Cuando el libro está listo |
| — | `update` | Después de `updateFromHtml()` |

---

## 2. Decisiones Arquitectónicas en la Migración

### 2.1. ¿Por qué `loadFromHTML` y no `loadFromImages`?

`loadFromImages` dibuja en canvas — no permite zoom CSS, anti-copia es más débil, y las imágenes se downsamplean. `loadFromHTML` mantiene las páginas como `<img>` con HTML real, lo que permite:

- Zoom CSS (transforms en el `#zoom-wrap`)
- Anti-copia más robusta (las imágenes son DOM real con `user-drag: none`)
- Calidad nativa (no re-encoding a canvas)

### 2.2. ¿Por qué destroy+recreate al rotar?

La API de StPageFlip 2.0.7 **no expone un método `update()` que acepte nuevas dimensiones**. Las únicas opciones para cambiar `width`/`height`/`usePortrait` al cambiar el viewport son:

1. **Destruir e instanciar de nuevo** (lo que hacemos)
2. Usar `size: 'stretch'` y dejar que el contenedor padre lo controle (pierde fidelidad)

Elegimos la primera porque preserva el control fino sobre el ratio de página.

**Para que el destroy sea seguro**, capturamos un snapshot del HTML original de las páginas al inicio (`snapshotPages()`) y lo restauramos antes de crear la nueva instancia (`restorePages()`). Esto evita el problema de que StPageFlip clone/mueva los elementos a su wrapper.

### 2.3. ¿Por qué el preloader sigue siendo crítico?

Las imágenes de la revista son ~1.2 MB cada una, 1275×1650px. **Decodificar una imagen JPEG de ese tamaño toma 50-100ms en CPU**. Si esa decodificación ocurre durante la animación de flip (700ms), se ven saltos de frames.

El preloader fuerza `image.decode()` para las primeras 4 páginas ANTES de mostrar el visor, y luego en `requestIdleCallback` warmea el resto en lotes de 2. Esto asegura que cada flip sucesivo encuentre las imágenes ya decodificadas en GPU.

### 2.4. ¿Por qué el zoom está fuera de StPageFlip?

StPageFlip **no soporta zoom nativamente** en HTML mode. Implementamos zoom externamente con CSS `transform: scale(N)` en `#zoom-wrap`, que envuelve a `#magazine`. Esto:

- Funciona sobre el contenido HTML real (no canvas)
- Permite 3 niveles (1x / 1.5x / 2.5x)
- Permite arrastrar con scroll del contenedor `#stage`
- Se desactiva limpiamente con `zoomReset()`

Cuando el zoom está activo, **deshabilitamos el swipe nativo de StPageFlip** y manejamos el swipe nosotros mismos para navegar.

---

## 3. Anti-copia (sin cambios respecto al original)

```javascript
// Bloqueado:
- Click derecho (contextmenu)
- Ctrl+S (guardar)
- Ctrl+P (imprimir)
- Ctrl+C fuera de inputs (copiar)
- PrintScreen (keycode 44)
- Drag de imágenes
```

Limitaciones conocidas (inherentes al web):
- Capturas con snipping tool del SO no se pueden bloquear
- DevTools puede revelar las URLs de las imágenes
- Para protección real se requeriría DRM (Widevine, PlayReady) que está fuera del alcance

---

## 4. Performance

### Métricas objetivo
- **First paint**: < 1.5s
- **Tiempo hasta interactivo**: < 3s (con caché de las 4 primeras imágenes)
- **Animación de flip**: 60 FPS (700ms duración)
- **Memoria**: < 80MB con 122 imágenes
- **CPU durante flip**: < 30% en mobile mid-range

### Optimizaciones implementadas
1. **GPU compositing**: `transform: translateZ(0)` en `#magazine` y `.pg-img`
2. **Lazy loading**: imágenes >12 con `loading="lazy"` (se promueven a `eager` al pre-decode)
3. **Image decode**: `img.decode()` antes de mostrar
4. **requestIdleCallback** para warmup en background
5. **`contain: layout style paint`** en `.pg-img` para aislar repaints
6. **Throttling de wheel**: 400ms entre cambios de página
7. **rAF para resize**: evita reflows múltiples

---

## 5. Testing manual

### Checklist de regresión post-migración

#### Desktop (1920×1080 Chrome)
- [ ] Carga inicial muestra portada sola
- [ ] Click "siguiente" muestra páginas 2-3 juntas
- [ ] Flip animation suave a 60 FPS
- [ ] Última página (122) muestra sola
- [ ] Zoom level 1 (1.5x) funciona y se puede arrastrar
- [ ] Zoom level 2 (2.5x) funciona y se puede arrastrar
- [ ] Búsqueda → ingresar "50" → va a página 50
- [ ] Búsqueda → click en thumb → va a esa página
- [ ] Índice → click en sección → va a su página
- [ ] Índice → descarga PDF
- [ ] Marcador (★) toggle funciona
- [ ] Marcadores persisten después de F5
- [ ] Ctrl+C bloqueado fuera de inputs
- [ ] Click derecho bloqueado

#### Tablet (iPad 768×1024)
- [ ] Portrait: una página
- [ ] Landscape: dos páginas
- [ ] Rotar → transición suave (con blur)
- [ ] Swipe izq/der funciona
- [ ] Touch en zoom para arrastrar

#### Mobile (375×667 iPhone)
- [ ] Siempre single page
- [ ] Swipe muy responsivo
- [ ] Tap en flechas funciona
- [ ] No scroll de página accidental al hacer swipe
- [ ] Búsqueda visible y usable
- [ ] Índice se abre y cierra correctamente

#### Edge cases
- [ ] Conexión lenta → preloader se muestra hasta tener 4 páginas
- [ ] Conexión MUY lenta → fallback de 5s muestra el visor con lo que se haya cargado
- [ ] Navegar a página > total → ignora
- [ ] Navegar a página < 1 → ignora
- [ ] Rotar pantalla durante un flip → no crash

---

## 6. Posibles problemas y soluciones

### Problema: La animación de flip se siente "saltada" en la primera vez
**Causa**: La imagen no estaba pre-decodificada.
**Solución**: Verificar que `preloadAndGo()` se ejecuta antes de `initPageFlip()`.

### Problema: El cambio de orientación pierde la página actual
**Causa**: El destroy/recreate no preserva el índice.
**Solución**: `createPageFlipInstance(d, pg - 1)` recibe `startPage` con la página actual menos 1.

### Problema: Marcadores no persisten entre ediciones
**Causa**: Por diseño — `BK_KEY = 'cf_bookmarks_' + revNum` incluye el número de revista.
**Es esperado**: Cada edición tiene sus propios marcadores.

### Problema: En móvil, el swipe a veces no responde
**Causa**: Si el evento se dispara durante `S.isTransitioning`, lo ignoramos.
**Solución**: Esperar a que `S.isTransitioning` sea false (la animación dura `C.FLIP_DURATION` = 700ms).

### Problema: La librería no carga (St undefined)
**Causa**: El CDN puede estar caído o bloqueado.
**Solución**: Hospedar `page-flip.browser.min.js` localmente en `/js/`.

---

## 7. Roadmap de mejoras futuras (opcional)

- [ ] Service Worker para caché offline
- [ ] PWA (instalable como app)
- [ ] Modo nocturno (filtro CSS sobre las imágenes)
- [ ] Sincronización de marcadores en la nube
- [ ] Estadísticas de lectura (qué páginas se leen más)
- [ ] Búsqueda de texto dentro del PDF (con PDF.js)
- [ ] Compartir páginas específicas vía URL hash (`#page=42`)

---

**Documento mantenido por**: Equipo técnico FCA UNAM
**Última revisión**: Mayo 2026
