/*
    *  ----------------------------------------------------------  *
    *  -----  route-home.js  --  /src/routes/route-home.js  -----  *
    *  ----------------------------------------------------------  *
*/

/// <reference path="../../types/route.d.js" />

import { paths } from './paths.js';

/**
 * ----------------------------
 * -----  `routeHome {}`  -----
 * ----------------------------
 * - Ruta de inicio de la SPA.
 * @type {Route}
 */
export const routeHome = {

    /** - `identificador de la ruta` */
    id: 'home',

    /** - `ruta relativa dentro de la SPA` */
    path: '',

    /** - `titulo que se aplica al documento` */
    pageTitle: 'Spike SPA jQuery - Inicio',

    /** - `titulo que el plugin pinta en el header y el footer` */
    headerTitle: 'Inicio',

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
        '#layoutMain': `${paths.pages}/home.html`,

        /** - `plantilla del aside derecho` */
        '#layoutAsideRight': paths.layoutAsideRight,

        /** - `plantilla del footer` */
        '#layoutFooter': paths.layoutFooter,
    },

    /** - `componentes que se inyectan dentro de la propia vista` */
    pagesComponents: [

        /** - `presentacion de la vista de inicio` */
        { url: `${paths.pagesComponents}/home-intro.html`, target: '[data-component-page="homeIntro"]' },

        /** - `tarjetas con lo que trae el starter` */
        { url: `${paths.pagesComponents}/home-features.html`, target: '[data-component-page="homeFeatures"]' },
    ],
};
