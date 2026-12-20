/** Format a long option, preserving zero and optionally an empty string. */
export function flag(
  name: string,
  value: string | number | null | undefined,
  { allowEmpty = false }: { allowEmpty?: boolean } = {}
): string | undefined {
  if (value === undefined || value === null || (value === '' && !allowEmpty)) {
    return undefined
  }

  return `--${name}=${value}`
}

/** Use the --no-name form for an explicit false when the flag is negatable. */
export function booleanFlag(
  name: string,
  value: boolean | undefined,
  { negatable = false }: { negatable?: boolean } = {}
): string | undefined {
  if (value === true) {
    return `--${name}`
  }

  return value === false && negatable ? `--no-${name}` : undefined
}

/** Keep string arguments, including empty strings. */
export function commandArgs(...args: (string | false | undefined)[]): string[] {
  return args.filter((arg): arg is string => typeof arg === 'string')
}
