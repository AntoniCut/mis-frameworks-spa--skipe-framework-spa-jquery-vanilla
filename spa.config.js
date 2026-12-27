/*
    *  -----------------------------------------------  *
    *  -----  spa.config.js  --  /spa.config.js  -----  *
    *  -----------------------------------------------  *
*/

//  -----  configuracion de build del spike para @antonydevtech/spa-build@0.1.0  -----
//  -----  consumidor sin packages/: framework y site-base apuntan a node_modules  -----

/** - `widgets de jQuery UI que se copian al vendor del build` */
const jqueryUiWidgets = [

    'node_modules/jquery-ui/ui/version.js',
    'node_modules/jquery-ui/ui/widget.js',
    'node_modules/jquery-ui/ui/data.js',
    'node_modules/jquery-ui/ui/plugin.js',
    'node_modules/jquery-ui/ui/scroll-parent.js',
    'node_modules/jquery-ui/ui/disable-selection.js',
    'node_modules/jquery-ui/ui/focusable.js',
    'node_modules/jquery-ui/ui/tabbable.js',
    'node_modules/jquery-ui/ui/form-reset-mixin.js',
    'node_modules/jquery-ui/ui/labels.js',
    'node_modules/jquery-ui/ui/keycode.js',
    'node_modules/jquery-ui/ui/position.js',
    'node_modules/jquery-ui/ui/unique-id.js',
    'node_modules/jquery-ui/ui/widgets/mouse.js',
    'node_modules/jquery-ui/ui/widgets/draggable.js',
    'node_modules/jquery-ui/ui/widgets/sortable.js',
    'node_modules/jquery-ui/ui/widgets/resizable.js',
    'node_modules/jquery-ui/ui/widgets/controlgroup.js',
    'node_modules/jquery-ui/ui/widgets/checkboxradio.js',
    'node_modules/jquery-ui/ui/widgets/button.js',
    'node_modules/jquery-ui/ui/widgets/dialog.js',
    'node_modules/jquery-ui/ui/widgets/datepicker.js',
    'node_modules/jquery-ui/ui/widgets/tooltip.js',
];

/**
 * ----------------------------
 * -----  `spaConfig {}`  -----
 * ----------------------------
 * - Configuracion de build que consume @antonydevtech/spa-build.
 */
export default {

    /** - `motor de la SPA que se arma en el build` */
    engine: 'jquery',

    /** - `directorios de trabajo del build` */
    dirs: {

        /** - `fuentes editables a mano` */
        src: 'src',

        /** - `salida de desarrollo` */
        app: 'app',

        /** - `salida de produccion` */
        dist: 'dist',

        /** - `carpeta de markdown con shiki` */
        markdownShiki: 'src/markdown-shiki',

        /** - `carpeta de modulos de ruta` */
        routes: 'src/routes',
    },

    /** - `resaltado de markdown con shiki` */
    shiki: {

        /** - `tema de shiki para los bloques de codigo` */
        theme: 'dark-plus',

        /** - `quitar el banner de cabecera en los bloques de codigo` */
        stripHeaderBanner: true,

        /** - `patron de archivos de ruta que se muestran como ejemplo` */
        routeFilePattern: /^route-.*\.js$/,

        /** - `archivo del manifiesto de rutas` */
        routeManifestFile: 'route-manifest.js',
    },

    /** - `base publica del sitio para dev-server y build` */
    siteBase: {

        /** - `modulo del paquete que resuelve SITE_BASE` */
        packageFile: 'node_modules/@antonydevtech/spa-server/src/site-base.js',

        /** - `config generada en app/config` */
        appConfigFile: 'app/config/site-base.js',

        /** - `carpeta que reexporta la config generada` */
        srcReexportDir: 'src/config',
    },

    /** - `archivos raiz que se copian a la salida` */
    root: {

        /** - `html raiz del spike` */
        indexHtml: 'index.html',

        /** - `reglas de rewrite del servidor` */
        htaccess: '.htaccess',
    },

    /** - `conversion de imagenes del curso` */
    convertImages: {

        /** - `glob de png de las clases` */
        pngGlob: 'src/assets/img/clase-*/*.png',
    },

    /** - `librerias de terceros que se copian al vendor` */
    vendor: {

        /** - `build de jQuery como modulo` */
        jqueryModule: 'node_modules/jquery/dist-module/jquery.module.min.js',

        /** - `archivos de jQuery UI que se incluyen` */
        jqueryUiWidgets,
    },

    /** - `paquetes del framework y sus destinos en app/framework` */
    framework: {

        /** - `fuente de jquery-spa-core` */
        jquerySpaCore: 'node_modules/@antonydevtech/jquery-spa-core/src',

        /** - `destino de jquery-spa-core en app` */
        jquerySpaCoreApp: 'app/framework/jquery-spa-core',

        /** - `fuente de vanilla-spa-core` */
        vanillaSpaCore: 'node_modules/@antonydevtech/vanilla-spa-core/src',

        /** - `destino de vanilla-spa-core en app` */
        vanillaSpaCoreApp: 'app/framework/vanilla-spa-core',

        /** - `fuente de spa-loading-effect` */
        spaLoadingEffect: 'node_modules/@antonydevtech/spa-loading-effect/src',

        /** - `destino de spa-loading-effect en app` */
        spaLoadingEffectApp: 'app/framework/spa-loading-effect',

        /** - `fuente de dev-logger` */
        devLogger: 'node_modules/@antonydevtech/dev-logger/src',

        /** - `destino de dev-logger en app` */
        devLoggerApp: 'app/framework/dev-logger',
    },

    /** - `archivos extra que se copian a la salida` */
    extraCopy: [],
};
