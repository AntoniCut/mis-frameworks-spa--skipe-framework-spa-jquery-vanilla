/*
    *  ----------------------------------------------------------  *
    *  -----  route-home.js  --  /src/routes/route-home.js  -----  *
    *  ----------------------------------------------------------  *
*/

/// <reference path="../../types/route.d.js" />

import { buildLayoutComponents, paths } from './paths.js';

/**
 * ----------------------------------
 * -----  `routeHome {}`  -----
 * ----------------------------------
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

    /** - `regiones del layout con la vista de esta ruta en #layoutMain` */
    components: buildLayoutComponents(`${paths.pages}/home.html`),

    /** - `componentes que se inyectan dentro de la propia vista` */
    pagesComponents: [

        /** - `presentacion de la vista de inicio` */
        { url: `${paths.pagesComponents}/home-intro.html`, target: '[data-component-page="homeIntro"]' },

        /** - `tarjetas con lo que trae el starter` */
        { url: `${paths.pagesComponents}/home-features.html`, target: '[data-component-page="homeFeatures"]' },
    ],

    /** - `scripts que el plugin carga despues de montar la vista` */
    scripts: [

        /** - `script clasico de la vista, corre con jQuery global` */
        { src: `${paths.scripts}/home/home.classic.js`, type: 'classic' },

        /** - `script module de la vista, el plugin ejecuta su export al importarlo` */
        { src: `${paths.scripts}/home/home.module.js`, type: 'module', exportFunctionName: 'initHomeModule' },
    ],
};
