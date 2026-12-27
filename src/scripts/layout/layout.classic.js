/*
    *  --------------------------------------------------------------------------  *
    *  -----  layout.classic.js  --  /src/scripts/layout/layout.classic.js  -----  *
    *  --------------------------------------------------------------------------  *
*/

//  -----  script clasico de la vista de layout: IIFE para no dejar globales  -----
(() => {

    /** - `vista montada por la ruta` */
    const $page = $('#layoutMain .page');

    //  -----  crear el aviso del script clasico  -----
    const badge = document.createElement('p');

    //  -----  clase y texto del aviso  -----
    badge.className = 'script-badge script-badge--classic';
    badge.textContent = 'Script clasico ejecutado: layout';

    //  -----  insertar el aviso al final de la vista  -----
    $page.append(badge);

    //  -----  animar la aparicion del aviso  -----
    $(badge).hide().slideDown(300);

    //  -----  latir el titulo de la vista  -----
    $('#layoutMain .page__title').animate({ opacity: 0.4 }, 250).animate({ opacity: 1 }, 450);

})();
