/*
    *  ------------------------------------------------------------------  *
    *  -----  route-manifest.js  --  /src/routes/route-manifest.js  -----  *
    *  ------------------------------------------------------------------  *
*/

//  -----  RouteManifestEntry lo publica @antonydevtech/jquery-spa-core  -----
//  -----  no hace falta redeclararlo en types/  -----

/**
 * --------------------------------
 * -----  `routeManifest []`  -----
 * --------------------------------
 * - `manifiesto ligero de rutas que consume el plugin`
 * @type {import('@antonydevtech/jquery-spa-core').RouteManifestEntry[]}
 */
export const routeManifest = [

    /** - `ruta de inicio` */
    { id: 'home', path: '', file: 'route-home' },

    /** - `ruta de las regiones del layout` */
    { id: 'layout', path: 'layout', file: 'route-layout' },

    /** - `ruta de la explicacion de componentes` */
    { id: 'components', path: 'components', file: 'route-components' },

    /** - `ruta de la vista About` */
    { id: 'about', path: 'about', file: 'route-about' },

    /** - `ruta de la pagina 404` */
    { id: '404NotFoundPage', path: '404', file: 'route-404' },
];
