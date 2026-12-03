# TSK packaging — comparación con la referencia

final result: passed

## Referencia y alcance

- Fuente visual: `/Users/valentinamasso/Downloads/BRAND IDENTITY.png` (1366 × 4102 px).
- Recorte de comparación: `../output/tsk-referencia-2026-12-03/referencia-contenido.png` (1366 × 2470 px, desde y=840). El recorte incluye la composición de TSK y excluye la portada y el footer de Canva.
- Implementación: `http://127.0.0.1:3000/trabajos/branding/the-slow-kale-packaging`.
- Implementation screenshot path: captura inline de CUA de `http://127.0.0.1:8866/comparacion.html`. La API devuelve la imagen inline y no proporciona una ruta de archivo. El montaje reproducible está en `../output/tsk-referencia-2026-12-03/comparacion.html`.
- Estado: escritorio, inglés. Se conserva el texto de packaging ya aprobado, en lugar del texto anterior de Canva que atribuía también la identidad.
- Normalización: referencia e implementación presentadas juntas a 600 px de ancho por bloque. Iframe de 1265 CSS px; composición de 1137 CSS px, escalada por 600/1137. Recorte y desplazamiento eliminan navegación y márgenes externos antes de comparar. No se infirió coincidencia de los encabezados o pies de página ajenos al alcance.

## Hallazgos y correcciones

Primera comparación conjunta:

- P2: el inicio de las fotos estaba demasiado separado de las etiquetas. Se redujeron los espacios superior e inferior de la introducción y se alinearon los títulos y etiquetas arriba.
- P2: la línea de botellas heredaba demasiado blanco del archivo original. El encuadre ahora excluye 18% arriba y 10% abajo, sin cortar ninguna botella.
- P2: Juiceclub conservaba el blanco superior e inferior del original y quedaba más chico en su columna. Se encuadró solamente ese blanco (12 px arriba y 10 px abajo), conservando el logotipo completo.

Segunda captura y comparación conjunta:

- Introducción: texto a la izquierda y las dos etiquetas superpuestas a la derecha.
- Primera fila: Juiceclub y Zéntrica apilados a la izquierda; foto grande de jugos a la derecha.
- Segunda fila: foto de tenis, variantes de etiquetas y foto de shots, en ese orden y con proporciones 516/319/497.
- Cierre: las siete botellas completas en una sola línea.
- No quedan hallazgos P0/P1/P2. Los archivos originales no se reexportaron ni se alteraron; se ajustó la composición y el encuadre del blanco.

## Superficies de fidelidad

- Tipografía: título y cuerpo conservan la familia de la web y una jerarquía equivalente a la referencia. No se observaron cortes ni superposiciones.
- Espaciado: las dos filas fotográficas, la superposición de etiquetas y el cierre de botellas coinciden en organización y proporciones con la referencia normalizada.
- Color: fondo crema y texto vino; las imágenes originales se conservan. La integración del blanco se aplica solamente a las etiquetas, Juiceclub y la línea de botellas.
- Imagen: mismas nueve piezas; no hay recreaciones, marcos de color ni piezas ficticias. Los encuadres retiran solamente márgenes blancos.
- Contenido: el texto publicado conserva el alcance confirmado por Valentina, diseño de packaging dentro de un estudio, y las traducciones existentes.

## Comprobación funcional y responsive

- Escritorio: nueve imágenes, sin placeholders; galería con imagen siguiente operativa.
- Mobile: viewport medido 375 CSS px; `scrollWidth` 375; nueve imágenes. Texto y etiquetas pasan a una columna; el collage conserva su disposición relativa.
- Se inspeccionó el primer pliegue y el conjunto fotográfico completo en mobile.
- Consola: ninguna entrada de error en la comprobación.
- Lint, typecheck, 16 manifiestos, 11 pruebas de medios y build de producción correctos.

## Checklist

- [x] Orden y composición de la referencia.
- [x] Etiquetas superpuestas junto al texto.
- [x] Nueve piezas disponibles en la galería.
- [x] Originales y proporciones conservados.
- [x] Captura conjunta posterior a las correcciones.
- [x] Vista mobile sin desborde horizontal.

Follow-up polish: sin pendientes bloqueantes; las piezas de menor resolución mantienen la limitación de los originales aceptados por la usuaria.
