/*
    *  -------------------------------------------------------------------  *
    *  -----  smoke-routes.test.js  --  /tests/smoke-routes.test.js  -----  *
    *  -------------------------------------------------------------------  *
*/

//  -----  smoke test de las rutas: sirve app/ y maneja Chrome headless por CDP  -----
//  -----  sin dependencias: node:http, node:test y el WebSocket global de Node  -----

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { spawn, execFileSync } from 'node:child_process';
import { readFile, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

/** - `raiz del proyecto` */
const ROOT = fileURLToPath(new URL('..', import.meta.url));

/** - `base publica con la que se sirve el sitio en el test` */
const SITE_BASE = 'skipe-framework-spa-jquery-vanilla';

/** - `tipos MIME de los archivos que sirve el test` */
const MIME = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.json': 'application/json',
    '.ico': 'image/x-icon',
};

/** - `estado compartido entre el before y el after` */
const ctx = { server: null, origin: '', cdp: null, chrome: null, profileDir: '' };

/**
 * ---------------------------------------------------
 * -----  `leerIndex()`  -----
 * ---------------------------------------------------
 * - Lee index.html y resuelve el placeholder de la base publica.
 * @return {Promise<string>} - HTML del documento raiz.
 */
const leerIndex = async () => {

    /** - `html raiz sin resolver la base` */
    const html = await readFile(join(ROOT, 'index.html'), 'utf8');

    //  -----  reemplazar todos los placeholders por la base del test  -----
    return html.replaceAll('%SITE_BASE%', `/${SITE_BASE}`);
};

/**
 * ------------------------------------------------------
 * -----  `crearServidor()`  -----
 * ------------------------------------------------------
 * - Levanta un estatico de app/ con fallback de SPA a index.html.
 * @return {Promise<import('node:http').Server>} - Servidor escuchando en un puerto libre.
 */
const crearServidor = async () => {

    /** - `servidor estatico del test` */
    const server = createServer(async (req, res) => {

        //  -----  path pedido, sin query string  -----
        const pathname = new URL(req.url, 'http://localhost').pathname;

        //  -----  intentar decodificar el path  -----
        let decodificado = pathname;
        try {
            //  -----  decodificar escapes percent  -----
            decodificado = decodeURIComponent(pathname);
        }
        //  -----  si el path viene mal formado, seguir con el crudo  -----
        catch (error) {
            //  -----  quedarse con el path sin decodificar  -----
            decodificado = pathname;
        }

        //  -----  quitar la base publica del path  -----
        const sinBase = decodificado.startsWith(`/${SITE_BASE}`)
            ? decodificado.slice(SITE_BASE.length + 1)
            : decodificado;

        /** - `ruta relativa al proyecto` */
        const relativa = normalize(sinBase).replace(/^([/\\])+/, '');

        //  -----  la raiz y cualquier ruta sin extension caen en index.html  -----
        if (relativa === '' || relativa === 'index.html' || extname(relativa) === '') {
            //  -----  responder el documento raiz con la base resuelta  -----
            res.writeHead(200, { 'content-type': MIME['.html'] });
            res.end(await leerIndex());
            return;
        }

        /** - `archivo pedido dentro del proyecto` */
        const archivo = join(ROOT, relativa);

        //  -----  no salir de la raiz del proyecto  -----
        if (!archivo.startsWith(ROOT) || !existsSync(archivo)) {
            //  -----  archivo inexistente: 404 real para detectar plantillas rotas  -----
            res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
            res.end('no existe');
            return;
        }

        //  -----  servir el archivo con su tipo  -----
        res.writeHead(200, { 'content-type': MIME[extname(archivo)] ?? 'application/octet-stream' });
        res.end(await readFile(archivo));
    });

    //  -----  escuchar en un puerto libre de loopback  -----
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));

    //  -----  guardar el servidor  -----
    ctx.server = server;

    //  -----  devolver el servidor ya escuchando  -----
    return server;
};

/**
 * ------------------------------------------------------------
 * -----  `leerPuertoDevtools(profileDir)`  -----
 * ------------------------------------------------------------
 * - Espera a que Chrome escriba el puerto de depuracion remota.
 * @param {string} profileDir - Carpeta de perfil temporal de Chrome.
 * @return {Promise<number>} - Puerto CDP de Chrome.
 */
const leerPuertoDevtools = async (profileDir) => {

    /** - `archivo donde Chrome publica el puerto` */
    const archivo = join(profileDir, 'DevToolsActivePort');

    /** - `instante limite de espera` */
    const limite = Date.now() + 15000;

    //  -----  esperar el archivo mientras Chrome arranca  -----
    while (Date.now() < limite) {

        //  -----  si ya existe, leer la primera linea  -----
        if (existsSync(archivo)) {

            /** - `primera linea del archivo: el puerto` */
            const puerto = Number((await readFile(archivo, 'utf8')).split('\n')[0]);

            //  -----  si el puerto es valido, devolverlo  -----
            if (Number.isInteger(puerto) && puerto > 0) {
                return puerto;
            }
        }

        //  -----  esperar un instante antes de reintentar  -----
        await new Promise((resolve) => setTimeout(resolve, 50));
    }

    //  -----  sin puerto no hay CDP  -----
    throw new Error('Chrome no publico DevToolsActivePort');
};

/**
 * ----------------------------------------------------------
 * -----  `conectarCdp(puerto)`  -----
 * ----------------------------------------------------------
 * - Conecta al target page de Chrome y devuelve un cliente CDP minimo.
 * @param {number} puerto - Puerto CDP de Chrome.
 * @return {Promise<{send: Function, close: Function}>} - Cliente CDP.
 */
const conectarCdp = async (puerto) => {

    /** - `lista de targets de Chrome` */
    const respuesta = await fetch(`http://127.0.0.1:${puerto}/json/list`);

    /** - `targets disponibles` */
    const targets = await respuesta.json();

    /** - `target de la pagina` */
    const page = targets.find((t) => t.type === 'page');

    //  -----  si no hay pagina, no se puede seguir  -----
    if (!page) {
        throw new Error('Chrome no expuso un target page');
    }

    /** - `websocket de la sesion CDP` */
    const ws = new WebSocket(page.webSocketDebuggerUrl);

    //  -----  esperar la apertura del websocket  -----
    await new Promise((resolve, reject) => {
        ws.addEventListener('open', resolve);
        ws.addEventListener('error', () => reject(new Error('no se pudo abrir el websocket CDP')));
    });

    /** - `resolvers de los comandos en vuelo, por id` */
    const pendientes = new Map();

    /** - `siguiente id de comando CDP` */
    let siguienteId = 0;

    //  -----  resolver cada respuesta por su id  -----
    ws.addEventListener('message', (event) => {

        /** - `mensaje CDP recibido` */
        const mensaje = JSON.parse(event.data);

        //  -----  si es la respuesta de un comando nuestro  -----
        if (mensaje.id && pendientes.has(mensaje.id)) {

            /** - `resolver pendiente de ese comando` */
            const resolve = pendientes.get(mensaje.id);

            //  -----  sacarlo del mapa  -----
            pendientes.delete(mensaje.id);

            //  -----  devolver la respuesta  -----
            resolve(mensaje);
        }
    });

    /**
     * -----------------------------------
     * -----  `send(method, params)`  -----
     * -----------------------------------
     * - Envia un comando CDP y espera su respuesta.
     * @param {string} method - Comando CDP.
     * @param {object} [params] - Parametros del comando.
     * @return {Promise<object>} - Resultado del comando.
     */
    const send = (method, params = {}) => new Promise((resolve, reject) => {

        /** - `id del comando` */
        const id = ++siguienteId;

        //  -----  registrar el resolver  -----
        pendientes.set(id, (mensaje) => {

            //  -----  si CDP respondio con error, rechazar  -----
            if (mensaje.error) {
                reject(new Error(`CDP ${method}: ${mensaje.error.message}`));
                return;
            }

            //  -----  devolver el resultado  -----
            resolve(mensaje.result);
        });

        //  -----  enviar el comando  -----
        ws.send(JSON.stringify({ id, method, params }));
    });

    //  -----  habilitar el dominio Page para navegar  -----
    await send('Page.enable');

    //  -----  cliente CDP listo  -----
    return { send, close: () => ws.close() };
};

/**
 * --------------------------------------------------------
 * -----  `evaluar(cdp, expresion)`  -----
 * --------------------------------------------------------
 * - Ejecuta una expresion en la pagina y devuelve su valor.
 * @param {{send: Function}} cdp - Cliente CDP.
 * @param {string} expresion - Expresion JS del navegador.
 * @return {Promise<*>} - Valor serializable de la expresion.
 */
const evaluar = async (cdp, expresion) => {

    /** - `resultado del Runtime.evaluate` */
    const resultado = await cdp.send('Runtime.evaluate', {
        expression: expresion,
        awaitPromise: true,
        returnByValue: true,
    });

    //  -----  si la pagina lanzo una excepcion, fallar  -----
    if (resultado.exceptionDetails) {
        throw new Error(`la pagina lanzo: ${resultado.exceptionDetails.text}`);
    }

    //  -----  devolver el valor evaluado  -----
    return resultado.result.value;
};

/**
 * --------------------------------------------------------------
 * -----  `esperar(cdp, expresion, timeoutMs)`  -----
 * --------------------------------------------------------------
 * - Repite una expresion hasta que devuelva true o venza el tiempo.
 * @param {{send: Function}} cdp - Cliente CDP.
 * @param {string} expresion - Condicion JS evaluada en la pagina.
 * @param {number} [timeoutMs=15000] - Tiempo maximo de espera.
 * @return {Promise<void>} - Resuelve cuando la condicion se cumple.
 */
const esperar = async (cdp, expresion, timeoutMs = 15000) => {

    /** - `instante limite de la espera` */
    const limite = Date.now() + timeoutMs;

    //  -----  sondear la condicion hasta que se cumpla  -----
    while (Date.now() < limite) {

        //  -----  si la condicion ya es cierta, terminar  -----
        if (await evaluar(cdp, expresion)) {
            return;
        }

        //  -----  esperar un instante antes de sondear de nuevo  -----
        await new Promise((resolve) => setTimeout(resolve, 100));
    }

    //  -----  se vencio el tiempo de espera  -----
    throw new Error(`timeout esperando: ${expresion}`);
};

/**
 * -------------------------------------------------------------
 * -----  `navegar(cdp, url, tituloEsperado)`  -----
 * -------------------------------------------------------------
 * - Navega a una URL y espera a que la ruta quede montada.
 * @param {{send: Function}} cdp - Cliente CDP.
 * @param {string} url - URL absoluta a cargar.
 * @param {string} tituloEsperado - document.title que debe quedar.
 * @return {Promise<void>} - Resuelve con la vista montada.
 */
const navegar = async (cdp, url, tituloEsperado) => {

    //  -----  pedir la navegacion  -----
    await cdp.send('Page.navigate', { url });

    //  -----  esperar loader fuera y titulo de la ruta  -----
    await esperar(cdp, `document.readyState === 'complete' && document.getElementById('loader') === null && document.title === ${JSON.stringify(tituloEsperado)}`);
};

/**
 * -----------------------------------------------------------
 * -----  `leerRutas()`  -----
 * -----------------------------------------------------------
 * - Carga el manifiesto y los modulos de ruta del proyecto.
 * @return {Promise<Array<object>>} - Entradas del manifiesto con su objeto de ruta.
 */
const leerRutas = async () => {

    /** - `modulo del manifiesto de rutas` */
    const manifiesto = await import(join(ROOT, 'src/routes/route-manifest.js'));

    /** - `rutas con su entrada de manifiesto` */
    const rutas = [];

    //  -----  recorrer las entradas del manifiesto  -----
    for (const entrada of manifiesto.routeManifest) {

        /** - `modulo del archivo de ruta` */
        const modulo = await import(join(ROOT, `src/routes/${entrada.file}.js`));

        //  -----  el primer export es el objeto de ruta  -----
        rutas.push({ entrada, ruta: Object.values(modulo)[0] });
    }

    //  -----  devolver las rutas cargadas  -----
    return rutas;
};

//  -----  preparar build, servidor, Chrome y CDP una sola vez  -----
before(async () => {

    //  -----  copiar src/ a app/ para que el test sirva el sitio actual  -----
    execFileSync('pnpm', ['refresh'], { cwd: ROOT, stdio: 'ignore' });

    //  -----  levantar el estatico del test  -----
    await crearServidor();

    //  -----  origen del sitio servido  -----
    ctx.origin = `http://127.0.0.1:${ctx.server.address().port}`;

    //  -----  carpeta de perfil temporal para Chrome  -----
    ctx.profileDir = await mkdtemp(join(tmpdir(), 'skipe-smoke-'));

    /** - `binario de Chrome a usar` */
    const chromeBin = ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium'].find((bin) => existsSync(bin));

    //  -----  sin Chrome no se puede correr el smoke test  -----
    if (!chromeBin) {
        throw new Error('no se encontro google-chrome, chromium ni chrome-stable en /usr/bin');
    }

    //  -----  lanzar Chrome headless con depuracion remota  -----
    ctx.chrome = spawn(chromeBin, [
        '--headless=new',
        '--no-sandbox',
        '--disable-gpu',
        '--hide-scrollbars',
        '--remote-debugging-port=0',
        `--user-data-dir=${ctx.profileDir}`,
        'about:blank',
    ], { stdio: 'ignore' });

    //  -----  leer el puerto CDP que publica Chrome  -----
    const puerto = await leerPuertoDevtools(ctx.profileDir);

    //  -----  conectar la sesion CDP  -----
    ctx.cdp = await conectarCdp(puerto);
});

//  -----  cerrar CDP, Chrome, servidor y perfil temporal  -----
after(async () => {

    //  -----  cerrar el websocket CDP  -----
    ctx.cdp?.close();

    //  -----  matar Chrome y esperar a que termine  -----
    if (ctx.chrome) {
        //  -----  registrar el cierre del proceso  -----
        const terminado = new Promise((resolve) => ctx.chrome.once('exit', resolve));

        //  -----  pedir la salida inmediata  -----
        ctx.chrome.kill('SIGKILL');

        //  -----  esperar el cierre antes de borrar el perfil  -----
        await terminado;
    }

    //  -----  cerrar el servidor estatico  -----
    if (ctx.server) {
        await new Promise((resolve) => ctx.server.close(resolve));
    }

    //  -----  borrar el perfil temporal de Chrome  -----
    if (ctx.profileDir) {
        //  -----  reintentar el borrado mientras Chrome suelta los archivos  -----
        await rm(ctx.profileDir, { recursive: true, force: true, maxRetries: 10, retryDelay: 100 });
    }
});

test('cada ruta del manifiesto monta header, footer, asides, vista y sus fragmentos', { timeout: 60000 }, async () => {

    /** - `rutas declaradas en el proyecto` */
    const rutas = await leerRutas();

    //  -----  recorrer cada ruta declarada como una regresion de la anterior  -----
    for (const { ruta } of rutas) {

        /** - `url absoluta de la ruta dentro del sitio` */
        const url = ruta.path === ''
            ? `${ctx.origin}/${SITE_BASE}/`
            : `${ctx.origin}/${SITE_BASE}/${ruta.path}`;

        //  -----  navegar y esperar el titulo de la ruta  -----
        await navegar(ctx.cdp, url, ruta.pageTitle);

        /** - `estado del DOM ya montado` */
        const estado = await evaluar(ctx.cdp, `(() => {
            const texto = (selector) => (document.querySelector(selector)?.textContent ?? '').trim();
            const visible = (selector) => (document.querySelector(selector)?.getBoundingClientRect().height ?? 0) > 0;
            const destinos = ${JSON.stringify((ruta.pagesComponents ?? []).map((c) => c.target))};
            return {
                header: texto('#layoutHeader #headerTitle'),
                footer: texto('#layoutFooter #footerTitle'),
                main: texto('#layoutMain').length,
                mainVisible: visible('#layoutMain'),
                menu: document.querySelectorAll('#layoutMenu .menu__link').length,
                asideLeft: texto('#layoutAsideLeft').length > 0,
                asideRight: texto('#layoutAsideRight').length > 0,
                errores: (document.body.innerText.match(/al cargar:/g) ?? []).length,
                destinos: destinos.map((t) => ({ t, largo: texto(t).length })),
            };
        })()`);

        //  -----  header y footer llevan el titulo que declara la ruta  -----
        assert.equal(estado.header, ruta.headerTitle, `${ruta.id}: header`);
        assert.equal(estado.footer, ruta.headerTitle, `${ruta.id}: footer`);

        //  -----  la vista esta montada y visible  -----
        assert.ok(estado.main > 0, `${ruta.id}: #layoutMain sin contenido`);
        assert.ok(estado.mainVisible, `${ruta.id}: #layoutMain no visible`);

        //  -----  las regiones comunes tienen su plantilla  -----
        assert.equal(estado.menu, 4, `${ruta.id}: menu`);
        assert.ok(estado.asideLeft, `${ruta.id}: aside izquierdo`);
        assert.ok(estado.asideRight, `${ruta.id}: aside derecho`);

        //  -----  ninguna plantilla cayo al HTML de error del plugin  -----
        assert.equal(estado.errores, 0, `${ruta.id}: plantilla que no cargo`);

        //  -----  cada target declarado en pagesComponents recibio su fragmento  -----
        for (const destino of estado.destinos) {
            assert.ok(destino.largo > 0, `${ruta.id}: target vacio ${destino.t}`);
        }
    }
});

test('el menu hamburguesa abre, cierra y navega entre rutas', { timeout: 60000 }, async () => {

    /** - `rutas declaradas en el proyecto` */
    const rutas = await leerRutas();

    /** - `ruta de inicio` */
    const home = rutas.find(({ ruta }) => ruta.id === 'home').ruta;

    /** - `ruta de destino de la navegacion` */
    const layout = rutas.find(({ ruta }) => ruta.id === 'layout').ruta;

    //  -----  arrancar desde la vista de inicio  -----
    await navegar(ctx.cdp, `${ctx.origin}/${SITE_BASE}/`, home.pageTitle);

    /** - `expresion del display del panel del menu` */
    const displayPanel = `getComputedStyle(document.querySelector('.navbar__container')).display`;

    //  -----  el panel arranca cerrado  -----
    assert.equal(await evaluar(ctx.cdp, displayPanel), 'none');

    //  -----  abrir con el boton hamburguesa  -----
    await evaluar(ctx.cdp, `document.querySelector('.navbar__btn-open').click()`);

    //  -----  esperar a que el panel quede visible  -----
    await esperar(ctx.cdp, `${displayPanel} !== 'none'`);

    //  -----  cerrar con el boton equis  -----
    await evaluar(ctx.cdp, `document.querySelector('.navbar__btn-close').click()`);

    //  -----  esperar a que el panel vuelva a ocultarse  -----
    await esperar(ctx.cdp, `${displayPanel} === 'none'`);

    //  -----  navegar con el enlace del menu  -----
    await evaluar(ctx.cdp, `document.querySelector('.navbar__container .menu__link[data-id="layout"]').click()`);

    //  -----  esperar la ruta de destino montada  -----
    await esperar(ctx.cdp, `document.title === ${JSON.stringify(layout.pageTitle)} && location.pathname.endsWith('/layout') && document.getElementById('loader') === null`);

    //  -----  el menu queda cerrado tras navegar  -----
    assert.equal(await evaluar(ctx.cdp, displayPanel), 'none');
});

test('una url desconocida monta la 404 con el layout completo', { timeout: 60000 }, async () => {

    /** - `rutas declaradas en el proyecto` */
    const rutas = await leerRutas();

    /** - `ruta 404 del proyecto` */
    const notFound = rutas.find(({ ruta }) => ruta.path === '404').ruta;

    //  -----  navegar a una ruta que no existe  -----
    await navegar(ctx.cdp, `${ctx.origin}/${SITE_BASE}/no-existe`, notFound.pageTitle);

    /** - `estado de la 404` */
    const estado = await evaluar(ctx.cdp, `({
        header: document.querySelector('#layoutHeader #headerTitle').textContent.trim(),
        main: document.querySelector('#layoutMain').textContent.includes('404'),
        menu: document.querySelectorAll('#layoutMenu .menu__link').length,
    })`);

    //  -----  la 404 usa el mismo layout  -----
    assert.equal(estado.header, notFound.headerTitle);
    assert.ok(estado.main);
    assert.equal(estado.menu, 4);
});

test('en layout, components y about las regiones apilan el texto debajo del selector por debajo de 1400px', { timeout: 60000 }, async () => {

    /** - `rutas declaradas en el proyecto` */
    const rutas = await leerRutas();

    /** - `ruta de layout` */
    const layout = rutas.find(({ ruta }) => ruta.id === 'layout').ruta;

    /** - `ruta de components` */
    const components = rutas.find(({ ruta }) => ruta.id === 'components').ruta;

    /** - `ruta de about` */
    const about = rutas.find(({ ruta }) => ruta.id === 'about').ruta;

    /**
     * ------------------------------------------------------------------------
     * -----  `medirRegion(ancho, selectorItem)`  -----
     * ------------------------------------------------------------------------
     * - Fija el ancho de ventana de Chrome y mide el item de regiones indicado.
     * @param {number} ancho - Ancho de viewport en pixeles.
     * @param {string} selectorItem - Selector del item de regiones a medir.
     * @return {Promise<{direccion: string, minWidth: string, spanDebajo: boolean}>} - Estilo medido.
     */
    const medirRegion = async (ancho, selectorItem) => {

        //  -----  fijar el viewport del test  -----
        await ctx.cdp.send('Emulation.setDeviceMetricsOverride', { width: ancho, height: 900, deviceScaleFactor: 1, mobile: false });

        //  -----  leer el estilo calculado y la posicion del texto  -----
        return evaluar(ctx.cdp, `(() => {
            const item = document.querySelector(${JSON.stringify(selectorItem)});
            const code = item.querySelector('code');
            const span = item.querySelector('span');
            return {
                direccion: getComputedStyle(item).flexDirection,
                minWidth: getComputedStyle(code).minWidth,
                spanDebajo: span.getBoundingClientRect().top >= code.getBoundingClientRect().bottom,
            };
        })()`);
    };

    try {
        //  -----  layout en 1399px: texto debajo del selector  -----
        await navegar(ctx.cdp, `${ctx.origin}/${SITE_BASE}/${layout.path}`, layout.pageTitle);
        const antes = await medirRegion(1399, '[data-component-page="layoutRegions"] .regions__item');
        assert.equal(antes.direccion, 'column', 'layout 1399px: direccion');
        assert.equal(antes.minWidth, '0px', 'layout 1399px: min-width del selector');
        assert.ok(antes.spanDebajo, 'layout 1399px: span debajo del code');

        //  -----  layout en 1400px: vuelve a la fila  -----
        const desde = await medirRegion(1400, '[data-component-page="layoutRegions"] .regions__item');
        assert.equal(desde.direccion, 'row', 'layout 1400px: direccion');
        assert.ok(!desde.spanDebajo, 'layout 1400px: span a la derecha del code');

        //  -----  layout en 767px: sigue apilado  -----
        const movil = await medirRegion(767, '[data-component-page="layoutRegions"] .regions__item');
        assert.equal(movil.direccion, 'column', 'layout 767px: direccion');

        //  -----  components en 1399px: texto debajo del selector  -----
        await navegar(ctx.cdp, `${ctx.origin}/${SITE_BASE}/${components.path}`, components.pageTitle);
        const componentsAntes = await medirRegion(1399, '[data-component-page="componentsInjection"] .regions__item');
        assert.equal(componentsAntes.direccion, 'column', 'components 1399px: direccion');
        assert.equal(componentsAntes.minWidth, '0px', 'components 1399px: min-width del selector');
        assert.ok(componentsAntes.spanDebajo, 'components 1399px: span debajo del code');

        //  -----  components en 1400px: vuelve a la fila  -----
        const componentsDesde = await medirRegion(1400, '[data-component-page="componentsInjection"] .regions__item');
        assert.equal(componentsDesde.direccion, 'row', 'components 1400px: direccion');
        assert.ok(!componentsDesde.spanDebajo, 'components 1400px: span a la derecha del code');

        //  -----  about en 1399px: texto debajo del selector  -----
        await navegar(ctx.cdp, `${ctx.origin}/${SITE_BASE}/${about.path}`, about.pageTitle);
        const aboutAntes = await medirRegion(1399, '[data-component-page="aboutStack"] .regions__item');
        assert.equal(aboutAntes.direccion, 'column', 'about 1399px: direccion');
        assert.equal(aboutAntes.minWidth, '0px', 'about 1399px: min-width del selector');
        assert.ok(aboutAntes.spanDebajo, 'about 1399px: span debajo del code');

        //  -----  about en 1400px: vuelve a la fila  -----
        const aboutDesde = await medirRegion(1400, '[data-component-page="aboutStack"] .regions__item');
        assert.equal(aboutDesde.direccion, 'row', 'about 1400px: direccion');
        assert.ok(!aboutDesde.spanDebajo, 'about 1400px: span a la derecha del code');
    } finally {
        //  -----  soltar el viewport fijado por el test  -----
        await ctx.cdp.send('Emulation.clearDeviceMetricsOverride');
    }
});

test('en la home las tarjetas y los asides no se solapan por debajo de 1300px', { timeout: 60000 }, async () => {

    /** - `rutas declaradas en el proyecto` */
    const rutas = await leerRutas();

    /** - `ruta de inicio` */
    const home = rutas.find(({ ruta }) => ruta.id === 'home').ruta;

    /**
     * ------------------------------------------------------------------------------
     * -----  `medirHome(ancho)`  -----
     * ------------------------------------------------------------------------------
     * - Fija el ancho de ventana y mide asides, main y tarjetas de la home.
     * @param {number} ancho - Ancho de viewport en pixeles.
     * @return {Promise<object>} - Medidas y solapamientos de la vista.
     */
    const medirHome = async (ancho) => {

        //  -----  fijar el viewport del test  -----
        await ctx.cdp.send('Emulation.setDeviceMetricsOverride', { width: ancho, height: 900, deviceScaleFactor: 1, mobile: false });

        //  -----  medir cajas y detectar solapamientos  -----
        return evaluar(ctx.cdp, `(() => {
            const rect = (el) => {
                const b = el.getBoundingClientRect();
                return { x: b.x, y: b.y, w: b.width, right: b.right, bottom: b.bottom };
            };
            const main = rect(document.querySelector('#layoutMain'));
            const asideRight = rect(document.querySelector('#layoutAsideRight'));
            const asides = [...document.querySelectorAll('.layout__aside:not(:empty)')].map((el) => rect(el).w);
            const cards = [...document.querySelectorAll('.cards .card')].map(rect);
            const solapa = (a, b) => a.x < b.right && a.right > b.x && a.y < b.bottom && a.bottom > b.y;
            return {
                asides,
                cards,
                enMain: cards.every((c) => c.x >= main.x - 0.5 && c.right <= main.right + 0.5),
                solapaAside: cards.some((c) => solapa(c, asideRight)),
                desborde: document.documentElement.scrollWidth - document.documentElement.clientWidth,
            };
        })()`);
    };

    //  -----  fijar el viewport inicial y navegar a la home  -----
    await ctx.cdp.send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 900, deviceScaleFactor: 1, mobile: false });
    await navegar(ctx.cdp, `${ctx.origin}/${SITE_BASE}/`, home.pageTitle);

    try {
        //  -----  1024 y 1299: asides compactos y tarjetas apiladas  -----
        for (const ancho of [1024, 1299]) {
            const medido = await medirHome(ancho);
            assert.deepEqual(medido.asides, [240, 240], `home ${ancho}px: ancho de asides`);
            assert.ok(medido.cards[1].y >= medido.cards[0].bottom - 0.5, `home ${ancho}px: tarjeta 2 debajo de la 1`);
            assert.ok(medido.cards[2].y >= medido.cards[1].bottom - 0.5, `home ${ancho}px: tarjeta 3 debajo de la 2`);
            assert.ok(medido.enMain, `home ${ancho}px: tarjetas dentro de main`);
            assert.ok(!medido.solapaAside, `home ${ancho}px: tarjetas sobre el aside derecho`);
            assert.equal(medido.desborde, 0, `home ${ancho}px: desborde horizontal`);
        }

        //  -----  1300: asides completos y tarjetas en fila  -----
        const ancho1300 = await medirHome(1300);
        assert.deepEqual(ancho1300.asides, [384, 384], 'home 1300px: ancho de asides');
        assert.equal(Math.round(ancho1300.cards[1].y), Math.round(ancho1300.cards[0].y), 'home 1300px: tarjetas en fila');
        assert.equal(Math.round(ancho1300.cards[2].y), Math.round(ancho1300.cards[0].y), 'home 1300px: tarjetas en fila');
        assert.ok(!ancho1300.solapaAside, 'home 1300px: tarjetas sobre el aside derecho');
        assert.equal(ancho1300.desborde, 0, 'home 1300px: desborde horizontal');

        //  -----  900: layout en columna y tarjetas en fila  -----
        const ancho900 = await medirHome(900);
        assert.equal(Math.round(ancho900.cards[1].y), Math.round(ancho900.cards[0].y), 'home 900px: tarjetas en fila');
        assert.equal(Math.round(ancho900.cards[2].y), Math.round(ancho900.cards[0].y), 'home 900px: tarjetas en fila');
        assert.ok(ancho900.enMain, 'home 900px: tarjetas dentro de main');
        assert.equal(ancho900.desborde, 0, 'home 900px: desborde horizontal');
    } finally {
        //  -----  soltar el viewport fijado por el test  -----
        await ctx.cdp.send('Emulation.clearDeviceMetricsOverride');
    }
});
