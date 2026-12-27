/*
    *  ------------------------------------------------------------------  *
    *  -----  route-manifest.js  --  /src/routes/route-manifest.js  -----  *
    *  ------------------------------------------------------------------  *
*/

/// <reference path="../../types/types.d.js" />

/**
 * --------------------------------
 * -----  `routeManifest []`  -----
 * --------------------------------
 * - `manifiesto ligero de rutas que consume el plugin`
 * @type {RouteManifestEntry[]}
 */
export const routeManifest = [

    /** - `ruta de inicio` */
    { id: 'home', path: '', file: 'route-home' },

    /** - `ruta de la vista About` */
    { id: 'about', path: 'about', file: 'route-about' },

    /** - `ruta de la pagina 404` */
    { id: '404NotFoundPage', path: '404', file: 'route-404' },
];
