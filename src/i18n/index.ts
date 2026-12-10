import { en } from './en';
import { zh } from './zh';
import type { Dictionary, Locale } from './types';

const dictionaries: Record<Locale, Dictionary> = { en, zh };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export const localeHtmlLang: Record<Locale, string> = {
  en: 'en',
  zh: 'zh-CN',
};

export const localePath: Record<Locale, string> = {
  en: '/',
  zh: '/zh/',
};

export type { Dictionary, Locale, FaqItem } from './types';