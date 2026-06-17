const addYears = (date, years) => {
  const value = new Date(`${date}T00:00:00`)
  value.setFullYear(value.getFullYear() + years)
  return value.toISOString().slice(0, 10)
}

const subtractYears = (date, years) => {
  const value = new Date(`${date}T00:00:00`)
  value.setFullYear(value.getFullYear() - years)
  return value.toISOString().slice(0, 10)
}

const daysUntil = (date) => {
  const today = new Date()
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate())
  const target = new Date(`${date}T00:00:00`)
  return Math.ceil((target - start) / 86400000)
}

module.exports = {
  addYears,
  daysUntil,
  subtractYears,
}

