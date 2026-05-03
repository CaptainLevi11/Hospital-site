export type ErrorLogLevel = 'error' | 'warn'

export type ErrorLogEntry = {
  time: string
  level: ErrorLogLevel
  context: string
  message: string
  detail?: string
}

const MAX = 200
const buffer: ErrorLogEntry[] = []

function serialize(err: unknown): string {
  if (err instanceof Error) return `${err.name}: ${err.message}\n${err.stack ?? ''}`
  try {
    return JSON.stringify(err)
  } catch {
    return String(err)
  }
}

/** Records an error for debugging; always logs to console as well. */
export function logError(context: string, err: unknown, message?: string): void {
  const entry: ErrorLogEntry = {
    time: new Date().toISOString(),
    level: 'error',
    context,
    message: message ?? serialize(err),
    detail: err instanceof Error ? err.stack : undefined,
  }
  buffer.push(entry)
  while (buffer.length > MAX) buffer.shift()
  console.error(`[errorLog:${context}]`, message ?? err, err)
}

export function logWarn(context: string, message: string, detail?: unknown): void {
  const entry: ErrorLogEntry = {
    time: new Date().toISOString(),
    level: 'warn',
    context,
    message,
    detail: detail !== undefined ? serialize(detail) : undefined,
  }
  buffer.push(entry)
  while (buffer.length > MAX) buffer.shift()
  console.warn(`[errorLog:${context}]`, message, detail)
}

export function getErrorLog(): readonly ErrorLogEntry[] {
  return buffer
}

export function clearErrorLog(): void {
  buffer.length = 0
}

declare global {
  interface Window {
    __GRH_ERROR_LOG__?: {
      get: () => readonly ErrorLogEntry[]
      clear: () => void
    }
  }
}

if (typeof window !== 'undefined') {
  window.__GRH_ERROR_LOG__ = { get: getErrorLog, clear: clearErrorLog }
}
