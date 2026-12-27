/*
    *  --------------------------------------------------------------------  *
    *  -----  home.classic.js  --  /src/scripts/home/home.classic.js  -----  *
    *  --------------------------------------------------------------------  *
*/

//  -----  script clasico de la vista de inicio: IIFE para no dejar globales  -----
(() => {

    /** - `vista montada por la ruta` */
    const $page = $('#layoutMain .page');

    //  -----  crear el aviso del script clasico  -----
    const badge = document.createElement('p');

    //  -----  clase y texto del aviso  -----
    badge.className = 'script-badge script-badge--classic';
    badge.textContent = 'Script clasico ejecutado: inicio';

    //  -----  insertar el aviso al final de la vista  -----
    $page.append(badge);

    //  -----  animar la aparicion del aviso  -----
    $(badge).hide().slideDown(300);

    //  -----  aparecer el titulo de la vista  -----
    $('#layoutMain .page__title').hide().fadeIn(700);

})();
