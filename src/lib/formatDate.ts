export function formatDate(dateInput: Date | string): string {
  const date =
    dateInput instanceof Date ? dateInput : new Date(`${dateInput}T00:00:00Z`)

  return date.toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
}
