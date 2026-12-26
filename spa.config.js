// Configuracion de build del spike para @antonydevtech/spa-build@0.1.0.
// Consumidor sin packages/: las rutas de framework/site-base apuntan a node_modules.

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

export default {
    engine: 'jquery',

    dirs: {
        src: 'src',
        app: 'app',
        dist: 'dist',
        markdownShiki: 'src/markdown-shiki',
        routes: 'src/routes',
    },

    shiki: {
        theme: 'dark-plus',
        stripHeaderBanner: true,
        routeFilePattern: /^route-.*\.js$/,
        routeManifestFile: 'route-manifest.js',
    },

    siteBase: {
        packageFile: 'node_modules/@antonydevtech/spa-server/src/site-base.js',
        appConfigFile: 'app/config/site-base.js',
        srcReexportDir: 'src/config',
    },

    root: {
        indexHtml: 'index.html',
        htaccess: '.htaccess',
    },

    convertImages: {
        pngGlob: 'src/assets/img/clase-*/*.png',
    },

    vendor: {
        jqueryModule: 'node_modules/jquery/dist-module/jquery.module.min.js',
        jqueryUiWidgets,
    },

    framework: {
        jquerySpaCore: 'node_modules/@antonydevtech/jquery-spa-core/src',
        jquerySpaCoreApp: 'app/framework/jquery-spa-core',
        vanillaSpaCore: 'node_modules/@antonydevtech/vanilla-spa-core/src',
        vanillaSpaCoreApp: 'app/framework/vanilla-spa-core',
        spaLoadingEffect: 'node_modules/@antonydevtech/spa-loading-effect/src',
        spaLoadingEffectApp: 'app/framework/spa-loading-effect',
        devLogger: 'node_modules/@antonydevtech/dev-logger/src',
        devLoggerApp: 'app/framework/dev-logger',
    },

    extraCopy: [],
};
