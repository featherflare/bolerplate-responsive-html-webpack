import { format } from 'date-fns'
import { th } from 'date-fns/locale'

export function intFrom(val) {
  if (val == null) return 0
  const s = String(val).trim()
  if (!s) return 0
  const head = s.split('.')[0].replace(/[^\d]/g, '')
  return head ? parseInt(head, 10) : 0
}

export function formatNumber(n) {
  try {
    return new Intl.NumberFormat('en-US').format(Number(n) || 0)
  } catch {
    return String(n)
  }
}

export function parseApiDate(v) {
  const s = String(v || '').trim()
  if (!s) return new Date(NaN)

  let m = s.match(
    /^(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2})(?::(\d{2}))?)?$/
  )
  if (m) {
    const [, dd, MM, yyyy, hh = '00', mm = '00', ss = '00'] = m
    return new Date(+yyyy, +MM - 1, +dd, +hh, +mm, +ss)
  }

  m = s.match(/^(\d{4})-(\d{2})-(\d{2})(?: T:(\d{2})(?::(\d{2}))?)?$/)
  if (m) {
    const [, yyyy, MM, dd, hh = '00', mm = '00', ss = '00'] = m
    return new Date(+yyyy, +MM - 1, +dd, +hh, +mm, +ss)
  }

  return new Date(s)
}

export function formatThaiDateTime({
  input,
  lo = th,
  dateFormat = 'd MMM',
  timeFormat = 'HH:mm',
  betweenFormat = '|',
}) {
  const date = new Date(input)
  const buddhistYear = date.getFullYear() + 543
  const dayMonth = format(date, dateFormat, { locale: lo })
  const time = format(date, timeFormat, { locale: lo })

  return lo === th
    ? `${dayMonth} ${buddhistYear} ${betweenFormat} ${time} น.`
    : `${dayMonth} ${buddhistYear} ${betweenFormat} ${time}`
}
