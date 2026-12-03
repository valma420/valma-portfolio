# TSK packaging — nueva grilla y originales de Canva

final result: passed

## Referencia y evidencia

- Source visual truth path: `/var/folders/cg/bmm0mbkn03x9m_94sq17p6gr0000gn/T/TemporaryItems/NSIRD_screencaptureui_7FRtB7/Captura de pantalla 2026-12-03 a la(s) 12.05.21 p. m..png` (760 × 994 px).
- Copia y recorte normalizado: `../output/tsk-referencia-2026-12-03/nueva-referencia-recorte.png` (743 × 977 px).
- Fuente de mayor calidad: `/Users/valentinamasso/Downloads/BRAND IDENTITY.pdf`, exportado desde la página 4 del Canva original, sin comprimir el PDF. Se conserva la composición de los dos PNG nuevos enviados por Valentina.
- Implementación: `http://127.0.0.1:3000/trabajos/branding/the-slow-kale-packaging`.
- Implementation screenshot path: capturas inline de CUA; la API no devuelve una ruta de archivo. Comparación conjunta reproducible: `../output/tsk-referencia-2026-12-03/comparacion-nueva.html`, servida en `http://127.0.0.1:8866/comparacion-nueva.html`.
- Estado: escritorio, inglés; viewport medido 1265 CSS px. La referencia y la grilla de 1137 CSS px se presentan juntas a 600 px de ancho, escala 600/1137 para la web. Se excluyen navegación e introducción, ausentes en la captura de referencia. La captura conjunta mide 1265 × 871 px; no se comparan tamaños sin normalizar.
- Mobile: override solicitado 375 × 812, ancho útil medido 360 CSS px por la barra de desplazamiento; `scrollWidth` también 360. Captura completa de 360 × 1148 px y detalle de la galería de 360 × 812 px.

## Comparación e iteraciones

1. Primera captura conjunta: la grilla ya tenía tres columnas y la línea de botellas nueva, pero la foto superior derecha heredaba el recorte horizontal de la exportación anterior. Hallazgo P2: faltaban partes de la escena. Resultado de esa comparación: bloqueado.
2. Se recuperó el PDF desde la sesión de Canva de la usuaria. Se extrajeron las ocho piezas desde sus rectángulos originales, incluidos la foto vertical y los stickers, sin reconstruir ni generar elementos.
3. Segunda captura conjunta: primera fila con Juiceclub y Zéntrica apilados, etiquetas sobre azul en el centro y escena vertical a la derecha; segunda fila con tenis, variantes y shots; siete botellas al cierre. El encuadre superior derecho se corrigió. No quedan hallazgos P0/P1/P2.

## Calidad y fidelidad

- Tipografía: se mantienen los textos y logotipos originales dentro de las piezas. La introducción conserva las familias y el texto aprobado de la web; sin cortes o superposiciones.
- Espaciado: proporciones relativas de las tres columnas y las dos filas conservadas. Separación adaptable entre 4 y 14 px. Diferencias menores de alineación subpíxel y de 1–3 px en los bordes fotográficos son P3, debidas a las proporciones propias de los originales; no se deforma ninguna imagen para compensarlas.
- Color: azul, rosa, crema y fondos de las piezas proceden del PDF. Se eliminaron las mezclas de color sobre las imágenes; no hay marcos añadidos.
- Imágenes: ocho exportaciones lossless WebP desde el PDF a 3 px por punto, sin filtros ni IA. El resultado decodificado es idéntico píxel a píxel al render de cada recorte. Informe: `../output/tsk-calidad-2026-12-03/quality-report.json`.
- Resoluciones: Juiceclub 1042×284; Zéntrica 1042×950; etiquetas azules 796×1268; escena de jugos 1169×1262; tenis 1159×1486; variantes 718×1479; shots 1119×1474; línea de botellas 3074×1224. El PDF contiene fotos originales de hasta 2016 px y textos/vector originales; el render no inventa detalle fotográfico.
- Se revisó también el contacto de las ocho piezas y, en el navegador, los detalles de la foto vertical y las etiquetas azules ampliadas. Esto verifica letras, bordes y encuadre con más detalle que la comparación reducida del conjunto.
- Contenido: se conserva el alcance confirmado de diseño de packaging dentro de un estudio. Traducciones y textos alternativos actualizados para el nuevo orden.
- Originales anteriores conservados; los dos PNG enviados se guardaron también en `../output/tsk-calidad-2026-12-03/`.

## Interacciones y comprobaciones

- Las ocho imágenes cargan; el visor abre la pieza seleccionada y avanza de 3/8 a 4/8 con la flecha, sin salir de pantalla completa.
- La composición completa permanece dentro del ancho útil mobile; sin desborde horizontal. Se inspeccionó el collage completo y una etiqueta ampliada en mobile.
- Consola de la comprobación local: ninguna entrada de error.
- Lint, typecheck, 16 manifiestos, 11 pruebas de medios y build de producción correctos.

## Checklist

- [x] Tres columnas superiores según la referencia nueva.
- [x] Foto vertical y stickers completos.
- [x] Imágenes nuevas con fondos correctos.
- [x] Ocho piezas con originales de mayor calidad, sin IA.
- [x] Galería ampliada con flechas.
- [x] Escritorio y mobile verificados.
- [x] Segunda comparación conjunta después de corregir el encuadre.

Follow-up polish: sin pendientes bloqueantes; el detalle fotográfico continúa limitado por el original incluido en Canva.
