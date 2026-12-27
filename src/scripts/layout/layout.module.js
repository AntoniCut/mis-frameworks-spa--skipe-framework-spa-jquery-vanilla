/*
    *  ------------------------------------------------------------------------  *
    *  -----  layout.module.js  --  /src/scripts/layout/layout.module.js  -----  *
    *  ------------------------------------------------------------------------  *
*/

/**
 * ------------------------------------
 * -----  `initLayoutModule()`  -----
 * ------------------------------------
 * - Anima la vista de layout con jQuery cuando el plugin ejecuta el export.
 * @return {void}
 */
export const initLayoutModule = () => {

    /** - `vista montada por la ruta` */
    const $page = $('#layoutMain .page');

    //  -----  crear el aviso del script module  -----
    const badge = document.createElement('p');

    //  -----  clase y texto del aviso  -----
    badge.className = 'script-badge script-badge--module';
    badge.textContent = 'Script module ejecutado: layout';

    //  -----  desplegar las regiones una por una  -----
    $('#layoutMain .regions__item').each((index, item) => {

        //  -----  esconder y desplegar cada region  -----
        $(item).hide().delay(index * 100).slideDown(300);
    });


    //  -----  insertar el aviso al final de la vista  -----
    $page.append(badge);
};
