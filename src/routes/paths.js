/*
    *  ------------------------------------------------  *
    *  -----  paths.js  --  /src/routes/paths.js  -----  *
    *  ------------------------------------------------  *
*/

//  -----  base publica sin barra final: en Node (smoke test) no hay document  -----
/** - `base publica del sitio, vacia fuera del navegador` */
const base = typeof document === 'undefined'
    ? ''
    : new URL(document.baseURI).pathname.replace(/\/$/, '');

/**
 * -------------------------
 * -----  `paths {}`  -----
 * -------------------------
 * - Rutas a los componentes y las vistas de la SPA.
 */
export const paths = {

    /** - `favicon por defecto de la aplicacion` */
    favicon: 'app/assets/favicon/framework-spa-with-jquery-and-vanilla-favicon.svg',

    /** - `plantilla del header del layout` */
    layoutHeader: 'app/components/layout/layout-header.html',

    /** - `plantilla del menu principal` */
    layoutMenu: 'app/components/menu.html',

    /** - `plantilla del aside izquierdo` */
    layoutAsideLeft: 'app/components/layout/layout-aside-left.html',

    /** - `plantilla del aside derecho` */
    layoutAsideRight: 'app/components/layout/layout-aside-right.html',

    /** - `plantilla del footer del layout` */
    layoutFooter: 'app/components/layout/layout-footer.html',

    /** - `carpeta de vistas de pagina` */
    pages: 'app/pages',

    /** - `carpeta de componentes que se inyectan dentro de las vistas` */
    pagesComponents: 'app/pages-components',

    /** - `carpeta de scripts de pagina: absoluta porque el plugin los importa con import()` */
    scripts: `${base}/app/js`,
};

/**
 * --------------------------------------------------
 * -----  `buildLayoutComponents(pageUrl)`  -----
 * --------------------------------------------------
 * - Arma el mapa de regiones del layout con la vista indicada en `#layoutMain`.
 * @param {string} pageUrl - URL relativa de la plantilla de la vista.
 * @return {RouteComponents} - Mapa selector → plantilla, nuevo en cada llamada.
 */
export const buildLayoutComponents = (pageUrl) => ({

    /** - `plantilla del header` */
    '#layoutHeader': paths.layoutHeader,

    /** - `plantilla del menu principal` */
    '#layoutMenu': paths.layoutMenu,

    /** - `plantilla del aside izquierdo` */
    '#layoutAsideLeft': paths.layoutAsideLeft,

    /** - `plantilla de la vista de la ruta` */
    '#layoutMain': pageUrl,

    /** - `plantilla del aside derecho` */
    '#layoutAsideRight': paths.layoutAsideRight,

    /** - `plantilla del footer` */
    '#layoutFooter': paths.layoutFooter,
});
