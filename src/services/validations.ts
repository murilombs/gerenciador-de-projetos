function isProperProjectName(value: string): boolean {
  return value.length > 0 && value.trim().split(' ').length >= 2
}

function isValidClientName(value: string): boolean {
  return value.length > 0 && value.trim().length >= 2
}

function isValidStartDate(value: string): boolean {
  const inputDate = Date.parse(value)
  const currentDate = Date.now()
  return value.length > 0 && inputDate >= currentDate
}

function isValidEndDate(value: string, startDate: string): boolean {
  const inputDate = Date.parse(value)
  const inputStartDate = Date.parse(startDate)
  return value.length > 0 && inputDate > inputStartDate
}

export { isProperProjectName, isValidClientName, isValidStartDate, isValidEndDate }
