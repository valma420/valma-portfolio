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
5. Revisar el proyecto en local con `draft: true`.
6. Cambiar a `draft: false`, validar y publicar.

Los borradores se cargan en desarrollo, pero se excluyen del build de
producción. El proyecto destacado con menor `order` aparece primero en su
categoría. Los demás se muestran automáticamente en el carril “More in…”.

## Campos compartidos de `project.json`

- `slug`: identificador y nombre de carpeta.
- `client`: nombre del cliente o marca.
- `year`: año numérico.
- `category`: `social-media`, `ux-ui`, `branding` o `graphic-systems`.
- `layout`: presentación visual compatible con la categoría.
- `featured`: prioriza el proyecto dentro de su categoría.
- `order`: orden ascendente, sin repetir dentro de la categoría.
- `draft`: oculta el proyecto en producción.
- `externalUrl`: Behance, prototipo o sitio publicado, opcional.
- `rail`: tamaño y portada o tratamiento gráfico de la card.
- `media`: recursos requeridos por el layout.

## Layouts

### `feed-and-stories`

Categoría `social-media`. Requiere arrays `feed` y `stories`. Cada idioma debe
proporcionar un alt por cada pieza mediante `feedAlts` y `storyAlts`.

### `responsive-prototype`

Categoría `ux-ui`. Define el nombre y dominio del producto. Cada idioma debe
incluir al menos dos entradas en `screens`.

### `brand-mosaic`

Categoría `branding`. Requiere `gallery`, con `src` y `fit`. Cada idioma debe
proporcionar el mismo número de entradas en `galleryAlts`.

### `graphic-carousel`

Categoría `graphic-systems`. Cada pieza puede usar una imagen real (`src`) o
una variante gráfica existente (`variant`). Los textos localizados van en
`pieces` dentro de cada `.mdx`.

## Comprobaciones

```bash
npm run projects:check
npm run typecheck
npm run lint
npm run build
```

La validación comprueba el esquema, traducciones, recursos inexistentes,
slugs, órdenes duplicados, alt text y requisitos específicos de cada layout.
