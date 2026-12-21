const IST_DATE_FORMATTER = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata',
  day: '2-digit',
  month: 'short',
  year: 'numeric',
});

const IST_DATETIME_FORMATTER = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata',
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  hour12: true,
});

export function formatIstDate(input: Date | string): string {
  return IST_DATE_FORMATTER.format(typeof input === 'string' ? new Date(input) : input);
}

export function formatIstDateTime(input: Date | string): string {
  return IST_DATETIME_FORMATTER.format(typeof input === 'string' ? new Date(input) : input);
}
