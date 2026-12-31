// Month links use #YYMM for 2000–2099, with #YYYYMM also accepted.
export function parseMonthHash(hash: string): Date | undefined {
  const match = /^#(\d{2}|\d{4})(0[1-9]|1[0-2])$/.exec(hash)
  if (!match) return undefined
  const year = Number(match[1]) + (match[1].length === 2 ? 2000 : 0)
  if (year < 1000) return undefined
  return new Date(Date.UTC(year, Number(match[2]) - 1, 1))
}

export function formatMonthHash(month: Date): string {
  const year = month.getUTCFullYear()
  const yearPart = year >= 2000 && year <= 2099 ? String(year).slice(-2) : String(year).padStart(4, '0')
  return '#' + yearPart + String(month.getUTCMonth() + 1).padStart(2, '0')
}
