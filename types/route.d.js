/*
    *  -----------------------------------------------  *
    *  -----  route.d.js  --  /types/route.d.js  -----  *
    *  -----------------------------------------------  *
*/

//  -----  tipos de ruta que consume el plugin v6 de jquery-spa-core  -----
//  -----  RouteManifestEntry si lo publica el paquete: se importa de el  -----
//  -----  aca van solo los tipos de ruta que ningun paquete declara  -----


/**
 * ----------------------------------
 * -----  `RouteComponents {}`  -----
 * ----------------------------------
 * - Mapa de componentes HTML a cargar dinamicamente en regiones del layout.
 * @typedef {Record<string, string|undefined>} RouteComponents
 * - La clave es el selector CSS y el valor la ruta al HTML que se carga ahi.
 * - Ejemplo: `{ "#layoutMenu": "app/components/menu.html" }`.
 */


/**
 * -------------------------------------
 * -----  `PageComponentEntry {}`  -----
 * -------------------------------------
 * - Componente HTML que se renderiza dentro de la propia vista actual.
 * @typedef {object} PageComponentEntry
 * @property {string} url - URL al archivo .html del componente de pagina.
 * @property {string} target - Selector CSS del contenedor donde se inserta el componente.
 */


/**
 * -----------------------------
 * -----  `RouteStyle {}`  -----
 * -----------------------------
 * - Hoja de estilos que se carga dinamicamente con la vista.
 * @typedef {object} RouteStyle
 * @property {string} href - Ruta absoluta o relativa del archivo CSS.
 */


/**
 * ------------------------------
 * -----  `RouteScript {}`  -----
 * ------------------------------
 * - Script que se carga dinamicamente con la vista.
 * @typedef {object} RouteScript
 * @property {string} src - Ruta absoluta o relativa del archivo JS.
 * @property {'classic'|'module'} [type] - Tipo de carga del script. Por defecto `classic`.
 * @property {string|null} [exportFunctionName] - Funcion exportada a ejecutar tras importar el modulo.
 */


/**
 * -------------------------------------
 * -----  `MarkdownShikiEntry {}`  -----
 * -------------------------------------
 * - Entrada que define un bloque HTML resaltado con Shiki y su contenedor.
 * @typedef {object} MarkdownShikiEntry
 * @property {string} fileName - Nombre del fichero .html generado.
 * @property {string} [fileExtension] - Lenguaje a resaltar: 'html' | 'css' | 'scss' | 'js' | 'php'.
 * @property {string} [urlInput] - URL del archivo fuente a renderizar.
 * @property {string} urlOutput - URL de la carpeta donde se guarda el .html generado.
 * @property {string} target - Selector CSS del contenedor donde se inserta el HTML.
 */


/**
 * ---------------------------
 * -----  `RouteLib {}`  -----
 * ---------------------------
 * - Modulo de jQuery UI que la ruta puede pedir bajo demanda.
 * @typedef {object} RouteLib
 * @property {string} name - Nombre del modulo de jQuery UI (por ejemplo `datepicker`).
 * @property {string} [version] - Version especifica de la libreria.
 */


/**
 * ------------------------
 * -----  `Route {}`  -----
 * ------------------------
 * - Configuracion de una ruta de la SPA que consume el plugin v6.
 * @typedef {object} Route
 * @property {string} id - Identificador unico de la ruta.
 * @property {string} path - URL interna asociada a la vista.
 * @property {string} pageTitle - Titulo que se aplica a la etiqueta `<title>`.
 * @property {string} favicon - Ruta del favicon que la vista aplica al entrar.
 * @property {RouteComponents} components - Mapa selector → URL de componente HTML.
 * @property {string} [headerTitle] - Titulo que el plugin pinta en `#layoutHeader #headerTitle` y `#layoutFooter #footerTitle`. Opcional: si falta, no se toca.
 * @property {PageComponentEntry[]|null} [pagesComponents] - Componentes que se renderizan dentro de la propia vista.
 * @property {RouteStyle[]|null} [styles] - Hojas CSS asociadas a la vista.
 * @property {RouteScript[]|null} [scripts] - Scripts que se cargan con la vista.
 * @property {RouteLib[]|null} [libs] - Modulos de jQuery UI bajo demanda para esta ruta.
 * @property {MarkdownShikiEntry[]|null} [MarkdownShikiHtml] - Bloques HTML resaltados con Shiki para esta vista.
 */
