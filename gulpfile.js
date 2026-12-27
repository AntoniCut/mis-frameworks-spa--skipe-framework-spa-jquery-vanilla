/*
    *  -------------------------------------------  *
    *  -----  gulpfile.js  --  /gulpfile.js  -----  *
    *  -------------------------------------------  *
*/

import 'dotenv/config';
import spaConfig from './spa.config.js';
import { registerGulp } from '@antonydevtech/spa-build/register-gulp.js';

/** @type {Record<string, unknown>} - `tareas de spa-build registradas para el proyecto` */
const tasks = registerGulp({ projectRoot: process.cwd(), config: spaConfig });

/** - `tareas de gulp que expone el proyecto` */
export const { refresh, resetDev, build, watchSrc } = tasks;

/** - `tarea por defecto del build` */
export default build;
