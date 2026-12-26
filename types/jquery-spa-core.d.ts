// Tipos de @antonydevtech/jquery-spa-core (los publica en types/ pero su package.json
// no tiene "types", asi que jsconfig.json los mapea con "paths" hasta aca).

/** - `opciones de start() del core jQuery` */
export interface JquerySpaCoreStartOptions {

    /** - `true: carga ESM; false: fallback CDN clasico` */
    isJQueryModule?: boolean;

    /** - `registra el plugin y arranca la SPA del proyecto` */
    initSpa: () => void;
}

/** - `arranque del motor jQuery + plugin SPA v6` */
export function start(options: JquerySpaCoreStartOptions): void;
