export function getByPath(obj: unknown, path: string): unknown {
  return path.split('.').reduce<unknown>((acc, part) => {
    if (acc !== null && typeof acc === 'object' && part in acc) {
      return (acc as Record<string, unknown>)[part]
    }
    return undefined
  }, obj)
}

export function getString(obj: unknown, path: string): string | undefined {
  const v = getByPath(obj, path)
  return typeof v === 'string' ? v : undefined
}
