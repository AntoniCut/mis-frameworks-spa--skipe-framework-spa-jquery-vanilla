/*
    *  ------------------------------------------------------------  *
    *  -----  route-about.js  --  /src/routes/route-about.js  -----  *
    *  ------------------------------------------------------------  *
*/

/// <reference path="../../types/route.d.js" />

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

    /** - `favicon que la vista aplica al entrar` */
    favicon: 'app/assets/favicon/framework-spa-with-jquery-and-vanilla-favicon.svg',

    /** - `selector del layout y su plantilla HTML` */
    components: {

        /** - `plantilla del menu principal` */
        '#layoutMenu': 'app/components/menu.html',

        /** - `plantilla de la vista About` */
        '#layoutMain': 'app/pages/about.html',
    },
};
