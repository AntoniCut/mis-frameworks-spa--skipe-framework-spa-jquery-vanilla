/*
    *  ---------------------------------------------------------------------  *
    *  -----  about.module.js  --  /src/scripts/about/about.module.js  -----  *
    *  ---------------------------------------------------------------------  *
*/

/**
 * ------------------------------------
 * -----  `initAboutModule()`  -----
 * ------------------------------------
 * - Anima la vista About con jQuery cuando el plugin ejecuta el export.
 * @return {void}
 */
export const initAboutModule = () => {

    /** - `vista montada por la ruta` */
    const $page = $('#layoutMain .page');

    //  -----  crear el aviso del script module  -----
    const badge = document.createElement('p');

    //  -----  clase y texto del aviso  -----
    badge.className = 'script-badge script-badge--module';
    badge.textContent = 'Script module ejecutado: about';

    //  -----  aparecer las regiones del stack con retardo  -----
    $('#layoutMain .regions__item').each((index, item) => {

        //  -----  arrancar invisible y aparecer cada region  -----
        $(item).css({ opacity: 0 }).delay(index * 90).animate({ opacity: 1 }, 350);
    });


    //  -----  insertar el aviso al final de la vista  -----
    $page.append(badge);
};
