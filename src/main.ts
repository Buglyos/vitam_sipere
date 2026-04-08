/*
* File: main.ts
* Author: Buglyos Attila
* Copyright: 2026, Buglyos Attila
* Group: Szoft II/E
* Date: 2026-04-05
* Github: https://github.com/Buglyos/
* Licenc: MIT
*/

import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import 'zone.js';


bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
