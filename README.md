# Spike: framework SPA jQuery con paquetes publicados en npm

Proyecto consumidor mínimo que usa los paquetes publicados del framework
(`@antonydevtech/jquery-spa-core@0.1.3`, `spa-loading-effect@0.1.1`,
`dev-logger@0.1.2`, `spa-server@0.1.0` y `spa-build@0.1.0`) sin incluir
`packages/` del monorepo.

## Arranque

Requiere Node >= 24 y pnpm.

```bash
cp env.example .env
pnpm install
pnpm typecheck    # chequeo de tipos con jsconfig.json
pnpm test         # smoke test de las rutas en Chrome headless
pnpm dev          # refresh + watch de src/ + dev-server
pnpm stop         # detiene el dev-server
pnpm build        # build de producción en dist/
pnpm preview      # sirve dist/
pnpm stop:preview # detiene el preview
```

- Dev: `http://localhost:9876/skipe-framework-spa-jquery-vanilla/`
- Preview: `http://localhost:8765/skipe-framework-spa-jquery-vanilla/`

`SITE_BASE` se define en `.env` (copiá `env.example` a `.env`); lo leen
`gulpfile.js` y los servidores de `spa-server` con `dotenv`.
Si el puerto 9876 está ocupado, el dev-server prueba los 19 siguientes y lo
avisa en consola. `pnpm dev` abre el navegador solo (BrowserSync).

## Cómo funciona

- **`src/` es lo único que se edita a mano.** `app/` (dev) y `dist/`
  (producción) los genera `spa-build` y están ignorados por git.
- **`spa.config.js`** es la config de `spa-build` adaptada a un consumidor sin
  `packages/`: `siteBase.packageFile` y `framework.*` apuntan a
  `node_modules/@antonydevtech/.../src`, `engine: 'jquery'` y el vendor
  (`jquery`, `jquery-ui`) sale de `node_modules`.
- **`gulpfile.js`** registra las tareas de `@antonydevtech/spa-build`
  (`refresh`, `resetDev`, `build`, `watchSrc`).

| Origen (`src/`) | Destino (`app/`) | Papel |
| --- | --- | --- |
| `engines/jquery/main.js` | `engines/jquery/` | Entry: `effectLoadingPage()` + `start({ isJQueryModule: true, initSpa })`. |
| `routes/route-manifest.js` y `routes/route-*.js` | `routes/` | Manifiesto ligero (`id`, `path`, `file`) y módulos de ruta (el primer export es el objeto de ruta con `components` y `pagesComponents`). |
| `routes/paths.js` | `routes/` | Rutas relativas a la base pública y `buildLayoutComponents(pageUrl)`, que arma el mapa de regiones del layout para cada ruta. |
| `pages/*.html` | `pages/` | Vistas que el plugin inyecta en `#layoutMain`, con contenedores `data-component-page`. |
| `pages-components/*.html` | `pages-components/` | Fragmentos que se inyectan dentro de las vistas por `pagesComponents`. |
| `scripts/<vista>/*.js` | `js/` | Scripts de página: uno clásico y otro module por vista, declarados en el `scripts` de cada ruta y cargados por el plugin después de montar la vista. |
| `components/menu.html` | `components/` | Menú común (`Inicio` / `Layout` / `Componentes` / `About`), inyectado en `#layoutMenu` por cada ruta. |
| `components/layout/layout-*.html` | `components/layout/` | Header, footer y asides (`layout-aside-left.html`, `layout-aside-right.html`), inyectados en sus regiones por cada ruta. |
| `scss/globals.scss` | `css/globals.css` | Entrada SCSS: `@forward` de los parciales de `base/`, `components/` y `pages/` (tokens, mixins, loader, layout, asides, páginas). |
| `assets/` | `assets/` | Favicons, fuentes y logos; `copyAssets` copia el árbol entero a `app/` y a `dist/`. |

`index.html` (raíz) tiene `<base href="%SITE_BASE%/">`, el `<link rel="icon">`
con el favicon por defecto
(`app/assets/favicon/framework-spa-with-jquery-and-vanilla-favicon.svg`), `#loader`, `#layout`
con las regiones `#layoutHeader`, `#layoutMenu`, `#layoutContent` (que contiene
`#layoutAsideLeft`, `#layoutMain` y `#layoutAsideRight`) y `#layoutFooter`, el import
map a `./app/framework/...` y el entry module dentro de
`<!-- @engine:jquery:start/end -->`.

Dentro del HTML inyectado, un `src`/`href` relativo se resuelve contra la URL
del propio componente, no contra la base del sitio; por eso los assets de un
componente se escriben con barra inicial (`/app/assets/...`) y el plugin les
antepone `settings.base`. En `index.html`, que no se inyecta, siguen siendo
relativos a `<base>`.

Cada ruta declara qué plantilla va en cada región con `components`, y qué
fragmentos se inyectan dentro de la propia vista con `pagesComponents`
(`{ url, target }` contra un contenedor `[data-component-page="..."]`). Si una
ruta no asigna plantilla a un aside, el contenedor queda vacío y el CSS lo saca
del flujo (`:not(:empty)`). El dev-server
filtra el motor y resuelve `%SITE_BASE%` al vuelo; `pnpm build` genera
`dist/index.html` ya filtrado, con la base resuelta y minificado, más
`dist/.htaccess`.

En `dist/` el `dev-logger` se reemplaza por la versión no-op
(`publishDevLoggerNoop`).

## Scripts de página

Cada ruta declara dos scripts en `scripts`:

- `type: 'classic'`: el plugin lo carga con `jQuery.getScript()`; corre con el
  `$` global y va envuelto en una IIFE para no dejar bindings sueltos.
- `type: 'module'`: el plugin lo carga con `import()` y ejecuta el export que
  nombra `exportFunctionName`.

La URL de `paths.scripts` es absoluta (`${base}/app/js`) porque `import()`
resolvería una ruta relativa contra el archivo del plugin y no contra
`<base>`; el `base` sale de `document.baseURI` y queda vacío en Node, donde
corre el smoke test. Cada script de página agrega un `.script-badge` a la vista
y lanza una animación jQuery, así se ve de un vistazo que los dos corrieron.

## Smoke test

`pnpm test` corre `node --test tests/*.test.js` (Node 24, sin dependencias) sobre
`tests/smoke-routes.test.js`:

- corre `pnpm refresh`, sirve `app/` con un estatico propio de `node:http` (mismo
  `SITE_BASE`, fallback de SPA a `index.html` y 404 real para plantillas que
  falten) y maneja Chrome headless por CDP con el `WebSocket` global de Node;
- recorre cada entrada del manifiesto leyendo los modulos de `src/routes/` y,
  por ruta, verifica que `#layoutMain` tenga contenido visible, que header y
  footer lleven el `headerTitle` declarado, que esten el menu y los dos asides,
  que ninguna plantilla caiga al HTML de error del plugin y que cada `target`
  de `pagesComponents` quede con su fragmento;
- prueba el menu hamburguesa (abre, cierra y navega por `data-id`) y una URL
  desconocida contra la 404.

Necesita `google-chrome`, `google-chrome-stable` o `chromium` en `/usr/bin`.

## Tipos en el editor

`pnpm typecheck` ejecuta `tsc -p jsconfig.json --noEmit` con TypeScript 5.9.3.
`jsconfig.json` usa `checkJs` + `strict` e incluye `src/engines`, `src/routes`
y `types/**` (excluye `node_modules`, `app` y `dist`). Los tipos de
`@antonydevtech/jquery-spa-core`, `@antonydevtech/spa-loading-effect` y
`@antonydevtech/dev-logger` se resuelven directo desde `node_modules` con
`moduleResolution: "bundler"` gracias al campo `"types"` y a la condición
`"types"` de cada `"exports"`; no hay `compilerOptions.paths` ni declaraciones
copiadas.

### Qué tipos traen los paquetes

Estos tipos **no** se declaran en el proyecto, vienen de los paquetes publicados:

- `@antonydevtech/jquery-spa-core@0.1.3`: `RouteManifestEntry`,
  `SpaPluginOptions`, `JquerySpaCoreStartOptions`, `start()`, la ampliación de
  `Jquery.fn` con `spaWithMethodLoadFromJQuery` y la de `Window` con `$`,
  `jQuery` y `__spaFirstRouteLoaded` (apoyados en `@types/jquery`).
- `@antonydevtech/dev-logger@0.1.2`: `createLogger` y compañía en su types de
  paquete; el global `DevLogger` solo lo declara el subpath `./global.js`, que
  este esqueleto no carga, por eso está replicado en `types/global.d.ts`.
- `@antonydevtech/spa-loading-effect@0.1.1`: `effectLoadingPage()`.

### Qué tipos son del proyecto

`types/` guarda solo lo que ningún paquete declara (sacado de `framework-spa`):

- `types/route.d.js`: el tipo `Route` que consume el plugin v6, con
  `RouteComponents`, `PageComponentEntry`, `RouteStyle`, `RouteScript`,
  `MarkdownShikiEntry` y `RouteLib`. Cada módulo de ruta lo referencia con
  `/// <reference path="../../types/route.d.js" />` y lo anota con `@type {Route}`.
  `favicon` es obligatorio; `headerTitle` es opcional y el plugin lo pinta en
  `#layoutHeader #headerTitle` y `#layoutFooter #footerTitle`; `styles` y
  `scripts` también quedan opcionales.
- `types/global.d.ts`: el global `DevLogger` del puente `global.js`.
- `types/dom.d.ts`: interfaces DOM extendidas (`HTMLNavElement`,
  `HTMLMainElement`, `HTMLSectionElement`…) y la View Transitions API, que la
  lib del editor puede no incluir; sirven para los casts de
  `getElementById`/`querySelector`.

Del framework quedan afuera, porque ya no hacen falta acá:
`config-options-spa.d.js` (alias de `SpaPluginOptions`),
`route-manifest.d.js` (duplica `RouteManifestEntry` del paquete),
`route-lib.d.js` (incluido en `route.d.js`),
`route-preload-payload.d.js` (interno del precargado del plugin) y
`jquery-spa-core-libs.d.ts` (solo si se importa el loader de jQuery UI por ese
subpath, que el import map no expone).

## Convenciones de código

Los `.js` y `.html` de `src/`, `index.html`, `gulpfile.js` y `spa.config.js`
siguen las skills globales `skill-javascript` y `skill-format-comment-code`:
banner de archivo con bordes de igual largo, bloque JSDoc con firma entre
backticks en cada función, `@type` en objetos exportados y un comentario
`//  -----  descripcion  -----` por instrucción. Al ser solo comentarios, no
cambian el comportamiento ni el build.

## Dependencias

- `dependencies`: `@antonydevtech/jquery-spa-core`, `@antonydevtech/spa-loading-effect`,
  `@antonydevtech/dev-logger`, `jquery` (`^4.1.0`) y `jquery-ui` (`^1.14.2`), que es
  lo que `spa-build` copia al árbol `app/framework`.
- `devDependencies`: `@antonydevtech/spa-build@0.1.0`, `@antonydevtech/spa-server@0.1.0`,
  `@types/jquery` (`^4.0.0`), `@types/jqueryui` (`^1.12.24`), `@types/gulp`
  (`^4.0.18`) y `@types/node` (`^26.6.4`), `gulp`, `dotenv`, `concurrently` y
  `typescript` (`5.9.3`).
- `pnpm-workspace.yaml`: `allowBuilds` en `false` para `@parcel/watcher` y `sharp`
  (sus build scripts no hacen falta para este spike) y `minimumReleaseAgeExclude`
  con las versiones de `@antonydevtech/*` recién publicadas para que pnpm las
  acepte durante la ventana de antigüedad mínima.

## Rutas de prueba

- `/skipe-framework-spa-jquery-vanilla/` → Home; los enlaces del menú y del aside
  izquierdo navegan sin recargar y actualizan la URL.
- `/skipe-framework-spa-jquery-vanilla/layout` → Layout (regiones y asides).
- `/skipe-framework-spa-jquery-vanilla/components` → Componentes (components y
  pages-components).
- `/skipe-framework-spa-jquery-vanilla/about` → About; se puede recargar directo.
- Cualquier ruta desconocida → 404 con el menú y los asides.

## Hallazgo: `SITE_BASE` vacío rompe el `pushState`

Con `SITE_BASE=` vacío (raíz del dominio), `jquery-spa-core@0.1.0` arma el pathname
como `//about` (`absoluteBase` `/` + `trimmed` `/about`), `new URL('//about', origin)` lo
interpreta como host `about` y el pathname queda `/`. Resultado: la vista cambia pero
la URL no. Con un `SITE_BASE` de subcarpeta, como el que usa este spike, anda bien.

## Qué queda afuera

- Motor vanilla: el spike es solo jQuery (`spa.config.js` → `engine: 'jquery'`).
- API (`api/src/app.js`) y backend.
- `src/assets`, `src/fonts`, `src/pages-components`, `src/markdown-shiki`, Shiki con
  contenido, `convertImages`: los toma `spa-build` si existen; acá no hacen falta.
