/*
    *  ------------------------------------------------------------------------------------  *
    *  -----  components.module.js  --  /src/scripts/components/components.module.js  -----  *
    *  ------------------------------------------------------------------------------------  *
*/

/**
 * ------------------------------------
 * -----  `initComponentsModule()`  -----
 * ------------------------------------
 * - Anima la vista de componentes con jQuery cuando el plugin ejecuta el export.
 * @return {void}
 */
export const initComponentsModule = () => {

    /** - `vista montada por la ruta` */
    const $page = $('#layoutMain .page');

    //  -----  crear el aviso del script module  -----
    const badge = document.createElement('p');

    //  -----  clase y texto del aviso  -----
    badge.className = 'script-badge script-badge--module';
    badge.textContent = 'Script module ejecutado: componentes';

    //  -----  aparecer las regiones con retardo  -----
    $('#layoutMain .regions__item').each((index, item) => {

        //  -----  arrancar invisible y aparecer cada region  -----
        $(item).css({ opacity: 0 }).delay(index * 90).animate({ opacity: 1 }, 350);
    });


    //  -----  insertar el aviso al final de la vista  -----
    $page.append(badge);
};
