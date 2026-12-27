/*
    *  -----------------------------------------------------------------------------  *
    *  -----  not-found.classic.js  --  /src/scripts/404/not-found.classic.js  -----  *
    *  -----------------------------------------------------------------------------  *
*/

//  -----  script clasico de la vista 404: IIFE para no dejar globales  -----
(() => {

    /** - `vista montada por la ruta` */
    const $page = $('#layoutMain .page');

    //  -----  crear el aviso del script clasico  -----
    const badge = document.createElement('p');

    //  -----  clase y texto del aviso  -----
    badge.className = 'script-badge script-badge--classic';
    badge.textContent = 'Script clasico ejecutado: 404';

    //  -----  insertar el aviso al final de la vista  -----
    $page.append(badge);

    //  -----  animar la aparicion del aviso  -----
    $(badge).hide().slideDown(300);

    //  -----  latir el titulo de la 404  -----
    $('#layoutMain .page__title').animate({ opacity: 0.3 }, 300).animate({ opacity: 1 }, 300).animate({ opacity: 0.3 }, 300).animate({ opacity: 1 }, 300);

})();
