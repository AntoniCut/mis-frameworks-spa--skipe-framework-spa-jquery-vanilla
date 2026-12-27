/*
    *  --------------------------------------------------------------  *
    *  -----  route-layout.js  --  /src/routes/route-layout.js  -----  *
    *  --------------------------------------------------------------  *
*/

/// <reference path="../../types/route.d.js" />

import { paths } from './paths.js';

/**
 * ------------------------------
 * -----  `routeLayout {}`  -----
 * ------------------------------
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

    /** - `selector del layout y su plantilla HTML` */
    components: {

        /** - `plantilla del header` */
        '#layoutHeader': paths.layoutHeader,

        /** - `plantilla del menu principal` */
        '#layoutMenu': paths.layoutMenu,

        /** - `plantilla del aside izquierdo` */
        '#layoutAsideLeft': paths.layoutAsideLeft,

        /** - `plantilla de la vista` */
        '#layoutMain': `${paths.pages}/layout.html`,

        /** - `plantilla del aside derecho` */
        '#layoutAsideRight': paths.layoutAsideRight,

        /** - `plantilla del footer` */
        '#layoutFooter': paths.layoutFooter,
    },

    /** - `componentes que se inyectan dentro de la propia vista` */
    pagesComponents: [

        /** - `regiones que inyecta cada ruta` */
        { url: `${paths.pagesComponents}/layout-regions.html`, target: '[data-component-page="layoutRegions"]' },

        /** - `como funcionan los asides` */
        { url: `${paths.pagesComponents}/layout-asides.html`, target: '[data-component-page="layoutAsides"]' },
    ],
};
