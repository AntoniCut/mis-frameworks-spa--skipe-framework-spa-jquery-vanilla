/*
    *  -------------------------------------------------  *
    *  -----  global.d.ts  --  /types/global.d.ts  -----  *
    *  -------------------------------------------------  *
*/

//  -----  los globales de jQuery ($, jQuery) y __spaFirstRouteLoaded ya los  -----
//  -----  declara @antonydevtech/jquery-spa-core en su types de paquete  -----
//  -----  aca solo va lo que ningun paquete publicado declara por si mismo  -----

/** - `logger de desarrollo que publica el puente global.js de dev-logger` */
declare var DevLogger: {

    /** - `crea un logger con alcance y nivel propios` */
    createLogger: typeof import('@antonydevtech/dev-logger').createLogger;
};
