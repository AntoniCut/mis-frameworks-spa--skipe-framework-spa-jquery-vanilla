/*
    *  --------------------------------------------------------------------------------------  *
    *  -----  components.classic.js  --  /src/scripts/components/components.classic.js  -----  *
    *  --------------------------------------------------------------------------------------  *
*/

//  -----  script clasico de la vista de componentes: IIFE para no dejar globales  -----
(() => {

    /** - `vista montada por la ruta` */
    const $page = $('#layoutMain .page');

    //  -----  crear el aviso del script clasico  -----
    const badge = document.createElement('p');

    //  -----  clase y texto del aviso  -----
    badge.className = 'script-badge script-badge--classic';
    badge.textContent = 'Script clasico ejecutado: componentes';

    //  -----  insertar el aviso al final de la vista  -----
    $page.append(badge);

    //  -----  animar la aparicion del aviso  -----
    $(badge).hide().slideDown(300);

    //  -----  parpadear el bloque de codigo de ejemplo  -----
    $('#layoutMain .code-sample').animate({ opacity: 0.5 }, 300).animate({ opacity: 1 }, 400);

})();
