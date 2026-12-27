/*
    *  ------------------------------------------------------  *
    *  -----  main.js  --  /src/engines/jquery/main.js  -----  *
    *  ------------------------------------------------------  *
*/

/// <reference path="../../../types/route.d.js" />

import { effectLoadingPage } from '@antonydevtech/spa-loading-effect';
import { start } from '@antonydevtech/jquery-spa-core';
import { routeManifest } from '../../routes/route-manifest.js';

/** @type {string} - `base publica sin barra final que resuelve el dev-server` */
const base = new URL(document.baseURI).pathname.replace(/\/$/, '');

/** @type {string} - `URL absoluta de app/routes donde viven los modulos de ruta` */
const routeModulesBase = new URL('../../routes', import.meta.url).href;

//  -----  montar el efecto de carga inicial  -----
effectLoadingPage();

/**
 * ---------------------
 * -----  `spa()`  -----
 * ---------------------
 * - Arranca la SPA de jQuery sobre el layout.
 * @return {void}
 */
const spa = () => {

    //  -----  cargar las rutas con el plugin de la SPA  -----
    $('#layout').spaWithMethodLoadFromJQuery({
        routeManifest,
        routeModulesBase,
        base,
    });
};

//  -----  iniciar el motor de la SPA  -----
start({
    isJQueryModule: true,
    initSpa: spa,
});
