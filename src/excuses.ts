import { ExcuseCategory, ExcuseIntensity, Excuse, TranslatedExcuse } from './types';
import { workExcuses } from './excuses/work';
import { socialExcuses } from './excuses/social';
import { fitnessExcuses } from './excuses/fitness';
import { choresExcuses } from './excuses/chores';
import { relationshipsExcuses } from './excuses/relationships';
import { schoolExcuses } from './excuses/school';

const excuses: Record<ExcuseCategory, Record<ExcuseIntensity, TranslatedExcuse[]>> = {
  work: workExcuses,
  social: socialExcuses,
  fitness: fitnessExcuses,
  chores: choresExcuses,
  relationships: relationshipsExcuses,
  school: schoolExcuses
};

let lastExcuse: TranslatedExcuse | null = null;

export const generateExcuse = (category: ExcuseCategory, intensity: ExcuseIntensity): TranslatedExcuse => {
  const categoryExcuses = excuses[category][intensity];
  let newExcuse: TranslatedExcuse;
  
  do {
    newExcuse = categoryExcuses[Math.floor(Math.random() * categoryExcuses.length)];
  } while (
    lastExcuse !== null && 
    categoryExcuses.length > 1 && 
    newExcuse.text === lastExcuse.text
  );
  
  lastExcuse = newExcuse;
  return newExcuse;
};