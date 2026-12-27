/*
    *  ------------------------------------------------------------------  *
    *  -----  home.module.js  --  /src/scripts/home/home.module.js  -----  *
    *  ------------------------------------------------------------------  *
*/

/**
 * ------------------------------------
 * -----  `initHomeModule()`  -----
 * ------------------------------------
 * - Anima la vista de inicio con jQuery cuando el plugin ejecuta el export.
 * @return {void}
 */
export const initHomeModule = () => {

    /** - `vista montada por la ruta` */
    const $page = $('#layoutMain .page');

    //  -----  crear el aviso del script module  -----
    const badge = document.createElement('p');

    //  -----  clase y texto del aviso  -----
    badge.className = 'script-badge script-badge--module';
    badge.textContent = 'Script module ejecutado: inicio';

    //  -----  animar cada tarjeta con un retardo escalonado  -----
    $('#layoutMain .card').each((index, card) => {

        //  -----  arrancar la tarjeta transparente y aparecerla  -----
        $(card).css({ opacity: 0 }).delay(index * 120).animate({ opacity: 1 }, 400);
    });


    //  -----  insertar el aviso al final de la vista  -----
    $page.append(badge);
};
