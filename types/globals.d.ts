// Globales que jquery-spa-core expone tras cargar jQuery y registrar el plugin SPA.

/** - `Objeto de configuracion para el plugin spaWithMethodLoadFromJQuery` */
interface SpaPluginOptions {

    /** - `manifiesto ligero de rutas ({ id, path, file }) para lazy loading` */
    routeManifest: Array<{ id: string; path: string; file: string }>;

    /** - `ruta base desde la que se importan dinamicamente los modulos de ruta` */
    routeModulesBase: string;

    /** - `ruta base publica de la aplicacion (sin barra final)` */
    base: string;

    /** - `habilita arrastrar y soltar para cargar rutas` */
    draggable?: boolean;

    /** - `funcion que carga modulos de jQuery UI bajo demanda por ruta` */
    libLoader?: ((name: string) => Promise<void>) | null;

    /** - `carpeta de temas de jQuery UI; por defecto se deriva de la ubicacion del plugin` */
    pathThemes?: string;
}

/** - `Elemento jQuery devuelto por $()` */
interface JQuerySpaElement {

    /**
     * ----------------------------------------------------
     * -----  plugin `spaWithMethodLoadFromJQuery()`  -----
     * ----------------------------------------------------
     * - Plugin SPA de jQuery (v6) que usa el metodo `load()` para inyectar los HTML de las rutas en `#layout` y manejar la navegacion.
     * @param options - Objeto de configuracion para la SPA.
     */
    spaWithMethodLoadFromJQuery(options: SpaPluginOptions): void;
}

/** - `$ de jQuery expuesto en window por jquery-spa-core` */
declare const $: (selector: string) => JQuerySpaElement;

/** - `jQuery expuesto en window por jquery-spa-core` */
declare const jQuery: (selector: string) => JQuerySpaElement;

interface Window {
    $?: typeof $;
    jQuery?: typeof jQuery;
    __spaFirstRouteLoaded?: boolean;
}
