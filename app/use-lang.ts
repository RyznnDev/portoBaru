'use client'

import { useSyncExternalStore } from 'react'

export type Lang = 'id' | 'en'
export type Localized = Record<Lang, string>

export const LANG_STORAGE_KEY = 'lang'
export const LANG_EVENT = 'langchange'

export function subscribeLang(onStoreChange: () => void) {
  window.addEventListener(LANG_EVENT, onStoreChange)
  window.addEventListener('storage', onStoreChange)
  return () => {
    window.removeEventListener(LANG_EVENT, onStoreChange)
    window.removeEventListener('storage', onStoreChange)
  }
}

export function getLangSnapshot(): Lang {
  try {
    return localStorage.getItem(LANG_STORAGE_KEY) === 'en' ? 'en' : 'id'
  } catch {
    return 'id'
  }
}

export function getServerLangSnapshot(): Lang {
  return 'id'
}

export function useLang(): Lang {
  return useSyncExternalStore(subscribeLang, getLangSnapshot, getServerLangSnapshot)
}

export function setStoredLang(next: Lang) {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, next)
  } catch {
    // localStorage tidak tersedia; bahasa tetap berganti untuk sesi ini
  }
  window.dispatchEvent(new Event(LANG_EVENT))
}
