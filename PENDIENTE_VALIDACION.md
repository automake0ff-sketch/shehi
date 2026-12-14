# PENDIENTE DE VALIDACIÓN — CARTA DE CHECHI'S COCINA CANADIENSE

Fecha de verificación: 2026-12-14  
Fuente analizada: `https://restaurantes-cerca-de-mi.es/f/chechi-s-cocina-canadiense-424569/menu/`  
Referencia adicional consultada: `https://www.instagram.com/chechiscocina/` y ficha del directorio (`https://restaurantes-cerca-de-mi.es/f/chechi-s-cocina-canadiense-424569/`).

---

## Resumen técnico de la verificación

Al inspeccionar el código HTML de la carta de referencia (`Status: 200 OK`), la página no contiene listado textual de platos ni precios; la carta está publicada exclusivamente como **10 fotografías enlazadas** (`Página 1 de 10` a `Página 10 de 10`) alojadas en `https://lh3.googleusercontent.com/gps-cs-s/...`.

Al intentar descargar las 10 imágenes (tanto en resolución `w1400-h1925-k-no` como `w480-h660-k-no-rw`), el servidor remoto (`Server: fife`) devuelve **`HTTP 403 Forbidden`** en las 10 URLs debido a que los tokens firmados de Google Maps (`gps-cs-s`) están caducados o restringidos. Por su parte, Instagram (`@chechiscocina`) devuelve únicamente metadatos generales de perfil sin listado de carta ni precios públicos.

En cumplimiento estricto de las reglas de exactitud, **no se han inventado productos, precios, ingredientes, variantes ni tamaños**. Todos los elementos que requieren lectura directa de las fotografías quedan documentados a continuación para su validación directa con el restaurante.

---

## Detalle por página de la carta

| Página de la carta | Producto / Dato afectado | Información que falta | Motivo por el que no se ha podido confirmar |
| --- | --- | --- | --- |
| **Página 1 de 10** | Portada / primera sección de la carta | Títulos de sección, nombres exactos de platos, descripciones, ingredientes, precios, variantes y suplementos | La URL de imagen `lh3.googleusercontent.com/gps-cs-s/ANWiy9TSj4...` devuelve `HTTP 403 Forbidden`, impidiendo leer la fotografía. |
| **Página 2 de 10** | Sección completa de carta (pág. 2) | Nombres comerciales exactos, ingredientes, precios y opciones adicionales | La URL de imagen `lh3.googleusercontent.com/gps-cs-s/ANWiy9QXDe...` devuelve `HTTP 403 Forbidden`, impidiendo su lectura visual. |
| **Página 3 de 10** | Sección completa de carta (pág. 3) | Nombres comerciales exactos, descripciones, precios y tamaños/variantes | La URL de imagen `lh3.googleusercontent.com/gps-cs-s/ANWiy9QMsz...` devuelve `HTTP 403 Forbidden`, impidiendo su lectura visual. |
| **Página 4 de 10** | Sección completa de carta (pág. 4) | Nombres comerciales exactos, ingredientes, precios y opciones | La URL de imagen `lh3.googleusercontent.com/gps-cs-s/ANWiy9QlCb...` devuelve `HTTP 403 Forbidden`, impidiendo su lectura visual. |
| **Página 5 de 10** | Sección completa de carta (pág. 5) | Nombres comerciales exactos, descripciones, precios y extras | La URL de imagen `lh3.googleusercontent.com/gps-cs-s/ANWiy9Tuf_...` devuelve `HTTP 403 Forbidden`, impidiendo su lectura visual. |
| **Página 6 de 10** | Sección completa de carta (pág. 6) | Nombres comerciales exactos, ingredientes, precios y variantes | La URL de imagen `lh3.googleusercontent.com/gps-cs-s/ANWiy9TTFE...` devuelve `HTTP 403 Forbidden`, impidiendo su lectura visual. |
| **Página 7 de 10** | Sección completa de carta (pág. 7) | Nombres comerciales exactos, descripciones, precios y tamaños | La URL de imagen `lh3.googleusercontent.com/gps-cs-s/ANWiy9Sua-...` devuelve `HTTP 403 Forbidden`, impidiendo su lectura visual. |
| **Página 8 de 10** | Sección completa de carta (pág. 8) | Nombres comerciales exactos, ingredientes, precios y bebidas/postres | La URL de imagen `lh3.googleusercontent.com/gps-cs-s/ANWiy9RL-y...` devuelve `HTTP 403 Forbidden`, impidiendo su lectura visual. |
| **Página 9 de 10** | Sección completa de carta (pág. 9) | Nombres comerciales exactos, descripciones, precios y opciones | La URL de imagen `lh3.googleusercontent.com/gps-cs-s/ANWiy9TrBg...` devuelve `HTTP 403 Forbidden`, impidiendo su lectura visual. |
| **Página 10 de 10** | Sección completa de carta (pág. 10) | Nombres comerciales exactos, ingredientes, precios y alérgenos/suplementos | La URL de imagen `lh3.googleusercontent.com/gps-cs-s/ANWiy9T7j2...` devuelve `HTTP 403 Forbidden`, impidiendo su lectura visual. |

---

## Elementos parcialmente corroborados en fuentes textuales (pendientes de precio y ficha exacta)

En reseñas públicas de Google recogidas en la ficha de referencia (`restaurantes-cerca-de-mi.es/f/chechi-s-cocina-canadiense-424569/`) y medios locales se mencionan los siguientes productos/conceptos, incluidos en la carta digital con estado **`Pendiente de validar`** y **sin precio ficticio**:

1. **Hamburguesas personalizables** (con opción de carne y opción vegetariana/vegana; mención a *Salsa Chechi*): faltan nombres exactos de carta, lista completa de ingredientes oficiales, variantes y precio.
2. **Hamburguesa del mes**: faltan receta vigente del mes, ingredientes exactos y precio.
3. **Grilled cheese sándwiches**: faltan variantes exactas de quesos/pan, ingredientes y precio.
4. **Patatas fritas**: faltan tamaños/formatos, salsas disponibles y precio.
5. **Galletas caseras (repostería)**: faltan sabores disponibles y precio.
6. **Cervezas y bebidas**: faltan referencias disponibles, tamaños y precios.

---

## Datos operativos pendientes para activación completa

- **Número oficial de WhatsApp**: pendiente de facilitar por el restaurante (`WHATSAPP_ENABLED = false`, `WHATSAPP_PHONE = ""` en `src/config/restaurantConfig.ts`).
- **Fotografías reales de platos del establecimiento**: actualmente se utilizan recursos visuales ilustrativos temporales claramente identificados para no hacerlos pasar por fotografías reales del restaurante.
