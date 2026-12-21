# HookHub: especificación refinada (tarjetas y cabecera)

## Contexto

HookHub muestra en `/` un catálogo de solo lectura con hooks de Claude Code. Cada hook aparece en una tarjeta, dentro de una cuadrícula, que enlaza a su repositorio de GitHub. Esta iteración mejora la presentación sin cambiar el modelo de datos ni la estructura de la página. Se divide en dos tareas independientes: **A**, las tarjetas, en `components/HookCard.tsx`, y **B**, la cabecera, en `app/page.tsx`. El filtro por evento queda aplazado.

Fuentes leídas: `CLAUDE.md`, `memory/spec/CLAUDE.md`, `app/page.tsx`, `components/HookCard.tsx` y `lib/hooks.ts`.

---

## 1. Funcionalidad existente (comprobada en el código)

| Área | Estado actual | Dónde |
| --- | --- | --- |
| Página | `<main>` con `max-w-6xl` que contiene `<header>`, la cuadrícula y el estado vacío | `app/page.tsx` |
| Cabecera | `h1` «HookHub» (`text-4xl`) y un párrafo descriptivo (`max-w-2xl`, `text-lg`) | `app/page.tsx` |
| Cuadrícula | `<ul>` con `grid-cols-1`, `sm:grid-cols-2`, `lg:grid-cols-3` y `gap-6`. Cada tarjeta va en un `<li>` con `key={repositoryUrl}` | `app/page.tsx` |
| Estado vacío | Muestra «There are currently no hooks to display.» cuando `hooks.length === 0` | `app/page.tsx` |
| Tarjeta | `<article>` de altura completa con este orden: categoría (`<p>` con forma de píldora), nombre (`h2`), descripción (`flex-1`) y enlace | `components/HookCard.tsx` |
| Enlace | Apunta a `repositoryUrl`. El texto visible es `owner/repo`, obtenido con `replace("https://github.com/", "")`. El `aria-label` es «View {name} on GitHub ({owner/repo})». Usa `break-all` para no desbordar y muestra el foco con `focus-visible:outline-2`. Se abre en la misma pestaña | `components/HookCard.tsx` |
| Datos | `Hook = { name, category, description, repositoryUrl }` y cinco entradas | `lib/hooks.ts` |
| Tema | Variantes `dark:` en todos los colores. Todo se renderiza en el servidor | ambos |

Problemas detectados en el código actual:
- La ruta `owner/repo` se calcula con un `replace` literal. Si la URL termina en `/` o en `.git`, o empieza por `www.` o `http://`, el texto visible y el `aria-label` salen incorrectos.
- El único objetivo táctil es el texto del enlace. En móvil es pequeño en comparación con la tarjeta.
- Los lectores de pantalla leen la categoría antes que el nombre del hook, sin ningún contexto que indique qué es.
- La cabecera no explica qué es un hook ni cuántos hay en el catálogo, y el `h1` no se reduce en pantallas estrechas.

---

## 2. Decisiones globales

- Se mantiene la cuadrícula actual de 1, 2 o 3 columnas con todas las tarjetas. No se pagina ni se oculta ninguna.
- No se modifican `lib/hooks.ts` ni el tipo `Hook`.
- No hay componentes de cliente ni dependencias nuevas. Todo sigue siendo un Server Component con Tailwind.
- Los textos de la interfaz siguen en inglés, como ahora.
- Los enlaces siguen abriéndose en la misma pestaña, sin `target="_blank"`, de acuerdo con el apartado «ordinary links» de `memory/spec/CLAUDE.md`.
- **Independencia:** la tarea A solo toca `components/HookCard.tsx`. La tarea B solo toca el bloque `<header>` de `app/page.tsx`. Ninguna depende de la otra, no comparten archivos nuevos y pueden hacerse en cualquier orden o en paralelo.

---

## 3. Tarea A: mejorar las tarjetas (`components/HookCard.tsx`)

### A1. Ruta del repositorio robusta
- Sustituir el `replace` por una función pura local, `getRepositoryPath(url)`. Debe analizar la URL con `new URL()`. Si el host es `github.com` o `www.github.com`, devuelve el `pathname` sin barras al principio ni al final y sin el sufijo `.git`. En cualquier otro caso, o si la URL no es válida, devuelve la URL original.
- El resultado se usa tanto en el texto visible como en el `aria-label`.

### A2. Orden y estructura del contenido
- El nuevo orden en el DOM y en pantalla es: nombre (`h2`), categoría, descripción y enlace. El nombre pasa a ser lo primero que se ve y se oye.
- La categoría mantiene el estilo de píldora y añade un prefijo visualmente oculto (`sr-only`): «Category: ».
- La descripción se muestra completa, sin truncar, y conserva `flex-1` para que todas las tarjetas de una fila tengan la misma altura.

### A3. Toda la tarjeta como objetivo del enlace
- Se aplica el patrón de enlace extendido: `relative` en el `<article>` y un pseudoelemento `after:absolute after:inset-0 after:rounded-xl` en el `<a>`. Así toda la tarjeta lleva al repositorio, pero sigue habiendo **un único enlace** en el árbol de accesibilidad.
- Al pasar el ratón cambia el borde de la tarjeta (`hover:border-zinc-400`, más la variante oscura).
- El indicador de foco se dibuja alrededor de toda la tarjeta, con `has-[a:focus-visible]:outline-2` o un `focus-visible:after:outline` equivalente, con el mismo grosor y color que el foco actual.
- Contrapartida aceptada: el texto de la tarjeta deja de poder seleccionarse con el ratón.

### A4. Indicador visual del enlace
- Detrás de `owner/repo` se añade un icono de flecha (↗) en SVG inline con `aria-hidden="true"`. No se usan logotipos de marcas.
- El texto visible sigue en `font-mono` y subrayado, y conserva `break-all`.

### A5. Lo que no cambia
- El `aria-label` mantiene el formato «View {name} on GitHub ({owner/repo})», que contiene el texto visible y cumple WCAG 2.5.3.
- Se conservan el modo oscuro, `h-full` y el contrato `HookCardProps = { hook: Hook }`.

### Criterios de aceptación A
1. Cada tarjeta muestra, en este orden, el nombre como `h2`, la categoría, la descripción y el enlace.
2. El `href` es exactamente `repositoryUrl`.
3. `getRepositoryPath` devuelve `owner/repo` en estos casos: `https://github.com/owner/repo`, `…/repo/`, `…/repo.git` y `https://www.github.com/owner/repo`. Con una URL que no sea de GitHub devuelve la URL completa.
4. Hacer clic o tocar en cualquier punto de la tarjeta abre el repositorio. Tab recorre exactamente un elemento enfocable por tarjeta y el foco se ve rodeando toda la tarjeta.
5. Un lector de pantalla anuncia la categoría como «Category: X» y el enlace con el nombre del hook y su repositorio. El icono no se anuncia.
6. A 320 px no hay desplazamiento horizontal y ningún texto se sale de la tarjeta.
7. Las tarjetas de una misma fila siguen teniendo la misma altura y el modo oscuro mantiene un contraste AA.

---

## 4. Tarea B: mejorar solo la cabecera (`app/page.tsx`)

El alcance es únicamente el elemento `<header>`. No se tocan `<main>`, la cuadrícula ni el estado vacío.

### B1. Título
- El `h1` sigue diciendo «HookHub». Pasa a un tamaño adaptable, `text-3xl sm:text-4xl`, con `text-balance`.

### B2. Descripción y contexto
- El párrafo explica en una o dos frases qué es un hook. Por ejemplo: «Hooks are commands that Claude Code runs automatically at set points, such as before a tool call or when Claude finishes. Browse open-source hooks and open each repository to read its source and setup instructions.»
- Se añade un enlace, «Learn how hooks work», a la guía oficial (`https://code.claude.com/docs/en/hooks-guide`), que ya cita `memory/spec/CLAUDE.md`. Usa el mismo estilo de subrayado y de foco que los enlaces de las tarjetas.
- El párrafo mantiene `max-w-2xl` y añade `text-pretty`.

### B3. Recuento del catálogo
- Cuando `hasHooks` es verdadero, se muestra un texto breve con el número de hooks: «5 hooks» o «1 hook», según el singular o el plural. Se calcula a partir de `hooks.length` y nunca se escribe a mano.
- Cuando el catálogo está vacío no aparece el recuento, porque ya se muestra el estado vacío.

### B4. Lo que no cambia
- No se añaden logotipo, navegación ni buscador.
- El `<header>` sigue dentro de `<main>` y la jerarquía de encabezados sigue siendo `h1` para la página y `h2` para cada tarjeta.

### Criterios de aceptación B
1. Solo cambia el bloque `<header>` de `app/page.tsx`. La cuadrícula y el estado vacío quedan idénticos.
2. El `h1` dice «HookHub», mide `text-3xl` en móvil y `text-4xl` desde `sm`, y a 320 px no rompe palabras.
3. La descripción explica qué es un hook. El enlace a la guía oficial funciona, se alcanza con Tab y su foco es visible.
4. El recuento coincide con `hooks.length`, respeta el singular y el plural y no aparece si el catálogo está vacío.
5. El contraste es AA en modo claro y oscuro y no hay desplazamiento horizontal a 320 px.

---

## 5. Aplazado

- **Filtro por evento.** Requiere añadir `events: HookEvent[]` a `Hook`, una fila de eventos en las tarjetas y un control de filtro, posiblemente con el estado en la URL. Hay que tener en cuenta `cacheComponents` y consultar la documentación de Next en `node_modules/next/dist/docs/`. Se especificará en una iteración propia.
- Búsqueda, filtro por categoría, envíos de la comunidad y datos de la API de GitHub.

## 6. Verificación (para cada tarea, cuando se implemente)

1. Ejecutar `npm install`, porque `node_modules` todavía no existe, y después `npm run dev`.
2. En `/`, comprobar el diseño a 320 px, a 768 px y a 1280 px de ancho, en modo claro y en modo oscuro.
3. Recorrer la página solo con el teclado: un foco por tarjeta y el enlace de la cabecera.
4. Abrir varios enlaces y confirmar que van al repositorio correcto.
5. Tarea A: añadir temporalmente una URL con `/` final o `.git` en local, sin hacer commit, para comprobar el criterio A3.
6. Tarea B: vaciar temporalmente `hooks` para comprobar que el recuento no aparece.
7. Ejecutar `npm run lint` y `npm run build` (o `npx tsc --noEmit`).

## 7. Seguimiento de documentación

Cuando la especificación esté aprobada, `memory/spec/CLAUDE.md` debería recoger las nuevas reglas de tarjeta y cabecera y anotar en *Future considerations* que el filtro por evento sustituye o se suma al filtro por categoría. Esta tarea no forma parte de A ni de B.
