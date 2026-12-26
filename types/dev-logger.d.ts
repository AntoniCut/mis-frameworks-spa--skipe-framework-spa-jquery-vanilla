// Tipos de @antonydevtech/dev-logger (los publica en types/ pero su package.json
// no tiene "types", asi que jsconfig.json los mapea con "paths" hasta aca).

/** - `opciones de createLogger` */
export interface DevLoggerOptions {
    scope: string;
    version?: string;
    level?: 'debug' | 'info' | 'success' | 'warn' | 'error' | 'silent';
    color?: boolean | 'auto';
}

/** - `logger de desarrollo` */
export interface DevLogger {
    banner(message?: string): void;
    section(title?: string): void;
    debug(...args: unknown[]): void;
    info(...args: unknown[]): void;
    success(...args: unknown[]): void;
    warn(...args: unknown[]): void;
    error(...args: unknown[]): void;
}

/** - `crea un logger con alcance y nivel propios` */
export function createLogger(options: DevLoggerOptions): DevLogger;
