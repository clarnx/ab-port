import { ui, defaultLang } from '@/i18n/ui'

const dataDictionaries = {
  es: () => import('@/data/projects.json').then((module) => module.default),
  en: () => import('@/data/projects.en.json').then((module) => module.default),
}

export const getDataDictionary = async (lang: keyof typeof ui) =>
  dataDictionaries[lang]() || dataDictionaries[defaultLang]()
