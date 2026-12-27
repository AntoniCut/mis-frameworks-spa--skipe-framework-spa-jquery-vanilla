/*
    *  ------------------------------------------------------------  *
    *  -----  route-about.js  --  /src/routes/route-about.js  -----  *
    *  ------------------------------------------------------------  *
*/

/// <reference path="../../types/route.d.js" />

import { paths } from './paths.js';

/**
 * -----------------------------
 * -----  `routeAbout {}`  -----
 * -----------------------------
 * - Ruta de la vista About de la SPA.
 * @type {Route}
 */
export const routeAbout = {

    /** - `identificador de la ruta` */
    id: 'about',

    /** - `ruta relativa dentro de la SPA` */
    path: 'about',

    /** - `titulo que se aplica al documento` */
    pageTitle: 'Spike SPA jQuery - About',

    /** - `titulo que el plugin pinta en el header y el footer` */
    headerTitle: 'About',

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
        '#layoutMain': `${paths.pages}/about.html`,

        /** - `plantilla del aside derecho` */
        '#layoutAsideRight': paths.layoutAsideRight,

        /** - `plantilla del footer` */
        '#layoutFooter': paths.layoutFooter,
    },

    /** - `componentes que se inyectan dentro de la propia vista` */
    pagesComponents: [

        /** - `paquetes publicados que consume el starter` */
        { url: `${paths.pagesComponents}/about-stack.html`, target: '[data-component-page="aboutStack"]' },
    ],
};
