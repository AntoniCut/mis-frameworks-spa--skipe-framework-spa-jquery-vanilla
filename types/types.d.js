/*
    *  -----------------------------------------------  *
    *  -----  types.d.js  --  /types/types.d.js  -----  *
    *  -----------------------------------------------  *
*/

/**
 * ------------------------------
 * -----  `RouteConfig {}`  -----
 * ------------------------------
 * - Configuracion de una ruta de la SPA.
 * @typedef {object} RouteConfig
 * @property {string} id - Identificador de la ruta.
 * @property {string} path - Ruta relativa dentro de la SPA.
 * @property {string} pageTitle - Titulo que se aplica al documento.
 * @property {Record<string, string>} components - Selector del layout y su plantilla HTML.
 */

/**
 * -------------------------------------
 * -----  `RouteManifestEntry {}`  -----
 * -------------------------------------
 * - Entrada del manifiesto de rutas que consume el plugin.
 * @typedef {object} RouteManifestEntry
 * @property {string} id - Identificador de la ruta.
 * @property {string} path - Ruta relativa dentro de la SPA.
 * @property {string} file - Nombre del modulo de ruta sin extension.
 */
