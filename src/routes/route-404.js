/*
    *  --------------------------------------------------------  *
    *  -----  route-404.js  --  /src/routes/route-404.js  -----  *
    *  --------------------------------------------------------  *
*/

/// <reference path="../../types/route.d.js" />

import { buildLayoutComponents, paths } from './paths.js';

/**
 * ----------------------------------
 * -----  `routeNotFound {}`  -----
 * ----------------------------------
 * - Ruta de la pagina 404 de la SPA.
 * @type {Route}
 */
export const routeNotFound = {

    /** - `identificador de la ruta` */
    id: '404NotFoundPage',

    /** - `ruta relativa dentro de la SPA` */
    path: '404',

    /** - `titulo que se aplica al documento` */
    pageTitle: 'Spike SPA jQuery - 404',

    /** - `titulo que el plugin pinta en el header y el footer` */
    headerTitle: 'Pagina no encontrada',

    /** - `favicon que la vista aplica al entrar` */
    favicon: paths.favicon,

    /** - `regiones del layout con la vista de esta ruta en #layoutMain` */
    components: buildLayoutComponents(`${paths.pages}/404.html`),

    /** - `scripts que el plugin carga despues de montar la vista` */
    scripts: [

        /** - `script clasico de la vista, corre con jQuery global` */
        { src: `${paths.scripts}/404/not-found.classic.js`, type: 'classic' },

        /** - `script module de la vista, el plugin ejecuta su export al importarlo` */
        { src: `${paths.scripts}/404/not-found.module.js`, type: 'module', exportFunctionName: 'initNotFoundModule' },
    ],
};
