# Gestión de proyectos de VALMA

La landing se alimenta desde esta carpeta. Cada proyecto vive en un directorio
propio y no requiere editar componentes React.

```text
content/projects/<slug>/
  project.json  Datos compartidos, publicación, orden, layout y recursos
  es.mdx        Textos en español (obligatorio)
  en.mdx        Textos en inglés (obligatorio para proyectos publicados)

public/projects/<slug>/
  ...           Imágenes y videos del proyecto
```

El `slug` usa minúsculas, números y guiones, sin espacios ni acentos. Debe ser
igual al nombre de la carpeta y al campo `slug` de `project.json`.

## Flujo para agregar un proyecto

1. Copiar `content/projects/_template/` y renombrar la carpeta.
2. Completar `project.json`, `es.mdx` y `en.mdx`.
3. Crear `public/projects/<slug>/` y colocar allí los recursos.
4. Ejecutar `npm run projects:check`.
5. Cambiar a `draft: false` para revisar la ficha en local antes de publicar.

La validación incluye los borradores. El catálogo y la navegación entre fichas muestran los proyectos publicados de cada categoría en orden ascendente.
La grilla conserva los espacios pendientes hasta completar seis tarjetas. Sólo las tarjetas de proyectos publicados abren una ficha.

## Campos compartidos de `project.json`

- `slug`: identificador y nombre de carpeta.
- `client`: nombre del cliente o marca.
- `year`: año numérico.
- `yearEnd`: año final opcional para mostrar un período, por ejemplo 2025–2026.
- `category`: `social-media`, `ux-ui`, `branding` o `graphic-systems`.
- `layout`: presentación visual compatible con la categoría.
- `presentation`: variante de la maqueta de Figma, opcional (ver abajo).
- `featured`: prioriza el proyecto dentro de su categoría.
- `order`: orden ascendente, sin repetir dentro de la categoría.
- `draft`: con `true`, la ficha queda fuera del catálogo y de las rutas del sitio.
- `externalUrl`: Behance, prototipo o sitio publicado, opcional.
- `rail`: tamaño y portada o tratamiento gráfico de la card.
- `media`: recursos requeridos por el layout.

## Layouts

### `feed-and-stories`

Categoría `social-media`. Requiere arrays `feed` y `stories`. Cada idioma debe
proporcionar un alt por cada pieza mediante `feedAlts` y `storyAlts`.

Variantes de `presentation`: `posts-stories` (por defecto), `posts`, `stories`,
`posts-stories-reels`, `posts-reels` y `reels`. Se pueden dejar vacíos los arrays que no se
utilicen. Los reels se declaran en `media.reels`, con sus `reelAlts` por idioma.
La validación exige los recursos correspondientes a la variante elegida.
`media.videoPosters` vincula cada ruta de video con una imagen de portada. Las
miniaturas usan esa portada y cargan el video cuando se abre el visor.
Las piezas con archivos vinculados se muestran y pueden abrirse en el visor con
flechas; los espacios sin archivos conservan sus placeholders.

Un carrusel ocupa una sola entrada de `media.feed`: `{ "slides": ["/projects/marca/post-01-01.jpg", "/projects/marca/post-01-02.jpg"] }`.
La primera slide es la portada del posteo. Las flechas y el gesto lateral del
visor recorren sus slides en ese orden antes de pasar a la siguiente pieza.
`feedAlts` sigue teniendo un texto por posteo; opcionalmente, `feedSlideAlts`
permite textos por slide usando el índice del posteo como clave, por ejemplo
`"0": ["Descripción de slide 1", "Descripción de slide 2"]` en cada idioma.

### `responsive-prototype`

Categoría `ux-ui`. Define el nombre y dominio del producto. Cada idioma debe
incluir al menos dos entradas en `screens`.

`presentation: "responsive"` muestra monitor y teléfono sincronizados (por
defecto); `"mobile"` muestra cuatro teléfonos. Ambas incluyen los tres recortes
superiores, tal como están en Figma.

Las capturas opcionales se cargan en `media.screens` como objetos con `desktop`
y/o `mobile` (rutas `/projects/...`). `media.wireframes` permite hasta tres
recortes superiores. Las capturas usan el mismo visor ampliado que las demás
categorías.

### `brand-mosaic`

Categoría `branding`. Requiere `gallery`, con `src` y `fit`. Cada idioma debe
proporcionar el mismo número de entradas en `galleryAlts`.

### `graphic-carousel`

Categoría `graphic-systems`. Cada pieza puede usar una imagen real (`src`) o
una variante gráfica existente (`variant`). Los textos localizados van en
`pieces` dentro de cada `.mdx`.

`presentation: "single"` muestra una pieza central (por defecto); `"system"`
usa el conjunto de seis piezas con sus diferentes proporciones.

Las piezas reales pueden incluir `width`, `height`, `fit: "contain"` y `row`.
Cuando todas tienen archivo y dimensiones, se muestran todas en el orden del
manifiesto, con sus proporciones originales y sin marcos ni espacios de muestra.
La galería ampliada conserva ese mismo orden. `unoptimized` conserva archivos
que requieren evitar otra compresión, como logos, paletas y piezas con texto.

En Branding y Graphic, `rowWidth` limita el ancho de una fila (hasta 1252 px).
Sirve para no ampliar de más un original pequeño; se declara en la primera
pieza de la fila. En mobile, las piezas pasan a una sola columna.

## Comprobaciones

```bash
npm run projects:check
npm run typecheck
npm run lint
npm run build
```

La validación comprueba el esquema, traducciones, recursos inexistentes,
slugs, órdenes duplicados, alt text y requisitos específicos de cada layout.
