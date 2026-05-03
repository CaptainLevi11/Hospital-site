import type { Locale } from '../locale'
import { en } from './en'
import { mr } from './mr'

export type MessageBundle = typeof en

export const messages: Record<Locale, MessageBundle> = {
  en,
  mr: mr as unknown as MessageBundle,
}
