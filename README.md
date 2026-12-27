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
| `routes/route-manifest.js` y `routes/route-*.js` | `routes/` | Manifiesto ligero (`id`, `path`, `file`) y módulos de ruta (el primer export es el objeto de ruta con `components`). |
| `pages/*.html` | `pages/` | Vistas que el plugin inyecta en `#layoutMain`. |
| `components/menu.html` | `components/` | Menú común (`Inicio` / `About`), inyectado en `#layoutMenu` por cada ruta. |
| `scss/globals.scss` | `css/globals.css` | Estilos: loader (`.fade-out`), layout (`.fade-in`), menú y páginas. |

`index.html` (raíz) tiene `<base href="%SITE_BASE%/">`, `#loader`, `#layout`
con `#layoutMenu` y `#layoutMain`, el import map a `./app/framework/...` y el
entry module dentro de `<!-- @engine:jquery:start/end -->`. El dev-server
filtra el motor y resuelve `%SITE_BASE%` al vuelo; `pnpm build` genera
`dist/index.html` ya filtrado, con la base resuelta y minificado, más
`dist/.htaccess`.

En `dist/` el `dev-logger` se reemplaza por la versión no-op
(`publishDevLoggerNoop`).

## Tipos en el editor

`pnpm typecheck` ejecuta `tsc -p jsconfig.json --noEmit` con TypeScript 5.9.3.
`jsconfig.json` usa `checkJs` + `strict` e incluye `src/engines`, `src/routes`
y `types/**` (excluye `node_modules`, `app` y `dist`). Los tipos de
`@antonydevtech/jquery-spa-core`, `@antonydevtech/spa-loading-effect` y
`@antonydevtech/dev-logger` se resuelven directo desde `node_modules` con
`moduleResolution: "bundler"` gracias al campo `"types"` y a la condición
`"types"` de cada `"exports"`; no hay `compilerOptions.paths` ni declaraciones
copiadas.

`@antonydevtech/jquery-spa-core` expone los tipos públicos del plugin v6 y de
los globales de jQuery (`$`, `jQuery`, `$.fn.spaWithMethodLoadFromJQuery` y
`SpaPluginOptions`), apoyados en `@types/jquery`, así que no hay declaraciones
locales de esa API.

`types/` guarda solo lo propio del proyecto:

- `types/types.d.js`: tipos del dominio (`RouteConfig` y `RouteManifestEntry`),
  que cada módulo de ruta y el manifiesto referencian con
  `/// <reference path="..." />`.
- `types/global.d.ts`: lugar reservado para tipos DOM extendidos y APIs que no
  están en la lib del editor; hoy no declara nada.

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

- `/skipe-framework-spa-jquery-vanilla/` → Home; el link "Ir a About" o el menú
  navegan sin recargar y actualizan la URL.
- `/skipe-framework-spa-jquery-vanilla/about` → About; se puede recargar directo.
- Cualquier ruta desconocida → 404 con el menú.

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
