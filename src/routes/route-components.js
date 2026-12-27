/*
    *  ----------------------------------------------------------------------  *
    *  -----  route-components.js  --  /src/routes/route-components.js  -----  *
    *  ----------------------------------------------------------------------  *
*/

/// <reference path="../../types/route.d.js" />

import { paths } from './paths.js';

/**
 * ----------------------------------
 * -----  `routeComponents {}`  -----
 * ----------------------------------
 * - Ruta que explica components y pages-components.
 * @type {Route}
 */
export const routeComponents = {

    /** - `identificador de la ruta` */
    id: 'components',

    /** - `ruta relativa dentro de la SPA` */
    path: 'components',

    /** - `titulo que se aplica al documento` */
    pageTitle: 'Spike SPA jQuery - Componentes',

    /** - `titulo que el plugin pinta en el header y el footer` */
    headerTitle: 'Componentes',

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
        '#layoutMain': `${paths.pages}/components.html`,

        /** - `plantilla del aside derecho` */
        '#layoutAsideRight': paths.layoutAsideRight,

        /** - `plantilla del footer` */
        '#layoutFooter': paths.layoutFooter,
    },

    /** - `componentes que se inyectan dentro de la propia vista` */
    pagesComponents: [

        /** - `inyeccion de components y pages-components` */
        { url: `${paths.pagesComponents}/components-injection.html`, target: '[data-component-page="componentsInjection"]' },
    ],
};
