// free signals: https://194-242-56-10.sslip.io/m/gh
export function isNonEmpty(value: string): boolean {
  return value.trim().length > 0
}

export function isInRange(value: number, min: number, max: number): boolean {
  return value >= min && value <= max
}
