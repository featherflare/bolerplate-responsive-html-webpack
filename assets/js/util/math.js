function currencyConvert(val) {
  let currency = Number(val).toLocaleString('en-US')
  return currency
}

export { currencyConvert }
