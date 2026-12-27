/*
    *  ----------------------------------------------------------  *
    *  -----  route-home.js  --  /src/routes/route-home.js  -----  *
    *  ----------------------------------------------------------  *
*/

/// <reference path="../../types/route.d.js" />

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

    /** - `favicon que la vista aplica al entrar` */
    favicon: 'app/assets/favicon/framework-spa-with-jquery-and-vanilla-favicon.svg',

    /** - `selector del layout y su plantilla HTML` */
    components: {

        /** - `plantilla del menu principal` */
        '#layoutMenu': 'app/components/menu.html',

        /** - `plantilla de la vista de inicio` */
        '#layoutMain': 'app/pages/home.html',
    },
};
