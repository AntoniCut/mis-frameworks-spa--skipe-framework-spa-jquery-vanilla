/*
    *  ---------------------------------------------------------------------------  *
    *  -----  not-found.module.js  --  /src/scripts/404/not-found.module.js  -----  *
    *  ---------------------------------------------------------------------------  *
*/

/**
 * ------------------------------------
 * -----  `initNotFoundModule()`  -----
 * ------------------------------------
 * - Anima la vista 404 con jQuery cuando el plugin ejecuta el export.
 * @return {void}
 */
export const initNotFoundModule = () => {

    /** - `vista montada por la ruta` */
    const $page = $('#layoutMain .page');

    //  -----  crear el aviso del script module  -----
    const badge = document.createElement('p');

    //  -----  clase y texto del aviso  -----
    badge.className = 'script-badge script-badge--module';
    badge.textContent = 'Script module ejecutado: 404';

    //  -----  desplegar el enlace de vuelta al inicio  -----
    $('#layoutMain .page__nav').hide().slideDown(500);


    //  -----  insertar el aviso al final de la vista  -----
    $page.append(badge);
};
