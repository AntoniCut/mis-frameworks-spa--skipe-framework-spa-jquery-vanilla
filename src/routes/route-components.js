/*
    *  ----------------------------------------------------------------------  *
    *  -----  route-components.js  --  /src/routes/route-components.js  -----  *
    *  ----------------------------------------------------------------------  *
*/

/// <reference path="../../types/route.d.js" />

import { buildLayoutComponents, paths } from './paths.js';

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

    /** - `regiones del layout con la vista de esta ruta en #layoutMain` */
    components: buildLayoutComponents(`${paths.pages}/components.html`),

    /** - `componentes que se inyectan dentro de la propia vista` */
    pagesComponents: [

        /** - `inyeccion de components y pages-components` */
        { url: `${paths.pagesComponents}/components-injection.html`, target: '[data-component-page="componentsInjection"]' },
    ],
};
