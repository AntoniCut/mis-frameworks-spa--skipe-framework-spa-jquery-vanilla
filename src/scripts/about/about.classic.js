/*
    *  -----------------------------------------------------------------------  *
    *  -----  about.classic.js  --  /src/scripts/about/about.classic.js  -----  *
    *  -----------------------------------------------------------------------  *
*/

//  -----  script clasico de la vista About: IIFE para no dejar globales  -----
(() => {

    /** - `vista montada por la ruta` */
    const $page = $('#layoutMain .page');

    //  -----  crear el aviso del script clasico  -----
    const badge = document.createElement('p');

    //  -----  clase y texto del aviso  -----
    badge.className = 'script-badge script-badge--classic';
    badge.textContent = 'Script clasico ejecutado: about';

    //  -----  insertar el aviso al final de la vista  -----
    $page.append(badge);

    //  -----  animar la aparicion del aviso  -----
    $(badge).hide().slideDown(300);

    //  -----  desplazar el titulo y volver a su sitio  -----
    $('#layoutMain .page__title').animate({ marginLeft: 24 }, 250).animate({ marginLeft: 0 }, 400);

})();
