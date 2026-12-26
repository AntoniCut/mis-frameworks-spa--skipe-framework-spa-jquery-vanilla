import 'dotenv/config';
import spaConfig from './spa.config.js';
import { registerGulp } from '@antonydevtech/spa-build/register-gulp.js';

const tasks = registerGulp({ projectRoot: process.cwd(), config: spaConfig });

export const { refresh, resetDev, build, watchSrc } = tasks;

export default build;
