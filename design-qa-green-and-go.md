# Green & Go — incorporación desde Canva

final result: passed

## Fuentes y alcance

- Original: `/Users/valentinamasso/Downloads/UXUI.pdf`, página 3 de `https://www.canva.com/design/DAHDG9b2B3U/ZKS5bCUpXVMlZnOJxzAirg/edit`, descargada sin comprimir.
- Figma original verificado con `get_design_context`: archivo `zBer56qKSvnXfSiXmivPTV`, nodo `374:6778`. Se comprobó acceso a la pantalla de onboarding y al contexto visual original; no se modificó el archivo.
- Se importaron trece piezas: un conjunto de tres teléfonos, cinco aplicaciones/mockups y siete pantallas de la app. Se conserva el contenido visual original y se reemplaza la presentación de ejemplo del portfolio.
- Se mantienen el encabezado común, el fondo de la web y los fondos propios de cada imagen. El texto introductorio se basa en la descripción real del Canva, sin atribuir una versión desktop.

## Calidad

- Los mockups se extraen a 3 px por punto desde sus encuadres de PDF; los siete teléfonos se extraen como imágenes originales de 528×1086 px con sus máscaras de transparencia.
- WebP sin pérdida, sin IA, filtros, redibujado de logos, recompresión de Next/Image ni pantallas recreadas con código.
- Para el conjunto de tres teléfonos se omiten únicamente las dos capas de fondo de página del PDF, conservando imágenes, transformaciones y máscaras.
- Informe reproducible de resoluciones y fuentes: `../output/green-and-go-canva-2026-12-03/quality-report.json`.

## Evidencia visual

- Ruta local: `http://127.0.0.1:3012/trabajos/ux-ui/green-and-go`.
- Capturas inline de CUA: página completa en escritorio de 1265 CSS px, mobile de 375 CSS px útiles y galería ampliada. La API no proporciona una ruta de archivo para las capturas.
- Comparación conjunta Canva/portfolio: `../output/green-and-go-canva-2026-12-03/comparison.html`, servida en `http://127.0.0.1:8867/comparison.html`. Recorte original del mosaico: `mosaic-reference.png`, 1537×836 px. Se normalizan referencia e implementación a 600 px de ancho; iframe de 1265 CSS px con mosaico de 1137 CSS px, escalado por 600/1137. Se conservan sujetos, encuadres, colores y orden de las cinco aplicaciones.
- Diferencias intencionales: huecos oscuros propios del portfolio en vez del fondo crema de la presentación; conjunto superior centrado después del encabezado común; teléfonos completos en siete columnas desktop y dos columnas mobile para facilitar su lectura.
- Se revisaron tipografía común y textos, espaciado, color, definición de las imágenes y contenido. No hay hallazgos P0/P1/P2.

## Funcional y comprobaciones

- Trece imágenes cargadas; cero placeholders. Ancho útil y scrollWidth coinciden en 1265 px y 375 px.
- Galería: se abre la pieza 5/13 y avanza con la flecha a 6/13 sin cerrar el visor.
- Las siete pantallas entran completas; no se añaden marcos de teléfono sobre los originales.
- Textos y enlaces verificados en español e inglés. Prototipo y proyecto completo enlazados a los destinos recuperados del Canva.
- Consola sin errores en la comprobación local.
- Lint, typecheck, dieciséis manifiestos, doce pruebas de medios y build correctos, incluyendo las portadas publicadas en `8f0da68`.
- La prueba previa de pantallas UX aisladas se actualizó para excluir expresamente la nueva galería real de su fixture; la prueba adicional valida las trece piezas, sus archivos, metadatos de calidad y enlace real al prototipo.
