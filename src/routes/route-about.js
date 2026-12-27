/*
    *  ------------------------------------------------------------  *
    *  -----  route-about.js  --  /src/routes/route-about.js  -----  *
    *  ------------------------------------------------------------  *
*/

/// <reference path="../../types/route.d.js" />

import { buildLayoutComponents, paths } from './paths.js';

/**
 * ----------------------------------
 * -----  `routeAbout {}`  -----
 * ----------------------------------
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

    /** - `regiones del layout con la vista de esta ruta en #layoutMain` */
    components: buildLayoutComponents(`${paths.pages}/about.html`),

    /** - `componentes que se inyectan dentro de la propia vista` */
    pagesComponents: [

        /** - `paquetes publicados que consume el starter` */
        { url: `${paths.pagesComponents}/about-stack.html`, target: '[data-component-page="aboutStack"]' },
    ],

    /** - `scripts que el plugin carga despues de montar la vista` */
    scripts: [

        /** - `script clasico de la vista, corre con jQuery global` */
        { src: `${paths.scripts}/about/about.classic.js`, type: 'classic' },

        /** - `script module de la vista, el plugin ejecuta su export al importarlo` */
        { src: `${paths.scripts}/about/about.module.js`, type: 'module', exportFunctionName: 'initAboutModule' },
    ],
};
