/*
    *  --------------------------------------------------------  *
    *  -----  route-404.js  --  /src/routes/route-404.js  -----  *
    *  --------------------------------------------------------  *
*/

/// <reference path="../../types/route.d.js" />

import { paths } from './paths.js';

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

    /** - `titulo que el plugin pinta en el header y el footer` */
    headerTitle: 'Pagina no encontrada',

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
        '#layoutMain': `${paths.pages}/404.html`,

        /** - `plantilla del aside derecho` */
        '#layoutAsideRight': paths.layoutAsideRight,

        /** - `plantilla del footer` */
        '#layoutFooter': paths.layoutFooter,
    },
};
