/*
    *  --------------------------------------------------------------  *
    *  -----  route-layout.js  --  /src/routes/route-layout.js  -----  *
    *  --------------------------------------------------------------  *
*/

/// <reference path="../../types/route.d.js" />

import { buildLayoutComponents, paths } from './paths.js';

/**
 * ----------------------------------
 * -----  `routeLayout {}`  -----
 * ----------------------------------
 * - Ruta que describe las regiones del layout.
 * @type {Route}
 */
export const routeLayout = {

    /** - `identificador de la ruta` */
    id: 'layout',

    /** - `ruta relativa dentro de la SPA` */
    path: 'layout',

    /** - `titulo que se aplica al documento` */
    pageTitle: 'Spike SPA jQuery - Layout',

    /** - `titulo que el plugin pinta en el header y el footer` */
    headerTitle: 'Layout',

    /** - `favicon que la vista aplica al entrar` */
    favicon: paths.favicon,

    /** - `regiones del layout con la vista de esta ruta en #layoutMain` */
    components: buildLayoutComponents(`${paths.pages}/layout.html`),

    /** - `componentes que se inyectan dentro de la propia vista` */
    pagesComponents: [

        /** - `regiones que inyecta cada ruta` */
        { url: `${paths.pagesComponents}/layout-regions.html`, target: '[data-component-page="layoutRegions"]' },

        /** - `como funcionan los asides` */
        { url: `${paths.pagesComponents}/layout-asides.html`, target: '[data-component-page="layoutAsides"]' },
    ],
};
