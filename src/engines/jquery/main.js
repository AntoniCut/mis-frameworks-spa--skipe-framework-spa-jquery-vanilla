import { effectLoadingPage } from '@antonydevtech/spa-loading-effect';
import { start } from '@antonydevtech/jquery-spa-core';
import { routeManifest } from '../../routes/route-manifest.js';

//  base publica sin barra final (sale del <base href> que resuelve el dev-server)
const base = new URL(document.baseURI).pathname.replace(/\/$/, '');

//  URL absoluta de app/routes: los modulos de ruta se importan desde el plugin
const routeModulesBase = new URL('../../routes', import.meta.url).href;

effectLoadingPage();

const spa = () => {
    $('#layout').spaWithMethodLoadFromJQuery({
        routeManifest,
        routeModulesBase,
        base,
    });
};

start({
    isJQueryModule: true,
    initSpa: spa,
});
