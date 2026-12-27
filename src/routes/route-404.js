/*
    *  --------------------------------------------------------  *
    *  -----  route-404.js  --  /src/routes/route-404.js  -----  *
    *  --------------------------------------------------------  *
*/

/// <reference path="../../types/route.d.js" />

/**
 * --------------------------------
 * -----  `routeNotFound {}`  -----
 * --------------------------------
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

    /** - `favicon que la vista aplica al entrar` */
    favicon: 'app/assets/favicon/framework-spa-with-jquery-and-vanilla-favicon.svg',

    /** - `selector del layout y su plantilla HTML` */
    components: {

        /** - `plantilla del menu principal` */
        '#layoutMenu': 'app/components/menu.html',

        /** - `plantilla de la vista 404` */
        '#layoutMain': 'app/pages/404.html',
    },
};
