export const fmtDate = (date: Date) =>
  new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
    .format(date)
    .replace(/ /g, ' ');

export const isoDate = (date: Date) => date.toISOString().slice(0, 10);

export const readingTime = (body: string | undefined) => {
  const words = (body ?? '').trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 210));
};

export const pad = (n: number) => String(n).padStart(2, '0');
