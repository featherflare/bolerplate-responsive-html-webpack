import { format } from 'date-fns'
import { th, enUS } from 'date-fns/locale'

function currencyConvert(val) {
  let currency = Number(val).toLocaleString('en-US')
  return currency
}

function formatThaiDateTime({
  input,
  lo = th,
  dateFormat = 'd MMM',
  timeFormat = 'HH:mm',
  betweenFormat = '|',
}) {
  const date = new Date(input)

  // แปลงปีเป็น พ.ศ.
  const buddhistYear = date.getFullYear() + 543

  // แปลงวัน/เดือน/เวลา
  const dayMonth = format(date, dateFormat, { locale: lo }) // 28 ก.พ.
  const time = format(date, timeFormat, { locale: lo }) // 23:59

  return lo === th
    ? `${dayMonth} ${buddhistYear} ${betweenFormat} ${time} น.`
    : `${dayMonth} ${buddhistYear} ${betweenFormat} ${time}`
}
export { currencyConvert, formatThaiDateTime }
