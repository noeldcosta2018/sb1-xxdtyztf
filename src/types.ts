export type ExcuseCategory = 'work' | 'social' | 'fitness' | 'chores' | 'relationships' | 'school';
export type ExcuseIntensity = 'mild' | 'plausible' | 'ridiculous' | 'outrageous';
export type Language = 'en' | 'fr' | 'es' | 'ar';

export interface Excuse {
  text: string;
  backstory: string;
  alibi: string;
}

export interface TranslatedText {
  en: string;
  fr: string;
  es: string;
  ar: string;
}

export interface TranslatedExcuse {
  text: TranslatedText;
  backstory: TranslatedText;
  alibi: TranslatedText;
}