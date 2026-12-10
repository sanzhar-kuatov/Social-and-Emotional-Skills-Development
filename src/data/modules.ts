import type { ModuleDef } from '../types';
import { natureModule } from './nature';
import { kazakhstanModule } from './kazakhstan';
import { professionsModule } from './professions';
import { familyModule } from './family';
import { planetsModule } from './planets';
import { clothingModule } from './clothing';
import { toolsModule } from './tools';
import { weatherModule } from './weather';
import { emotionsModule } from './emotions';

/** Order of the cards on the main screen. To add a module, create a data file and list it here. */
export const MODULES: ModuleDef[] = [
  natureModule,
  kazakhstanModule,
  professionsModule,
  familyModule,
  planetsModule,
  clothingModule,
  toolsModule,
  weatherModule,
  emotionsModule,
];

export const getModule = (id: string) => MODULES.find((m) => m.id === id);
