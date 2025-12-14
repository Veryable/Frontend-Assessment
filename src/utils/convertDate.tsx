export const formatTimeRange = (start: string, end: string) => {
  const startDate = new Date(start);
  const endDate = new Date(end);

  const options: Intl.DateTimeFormatOptions = {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  };

  const startStr = startDate.toLocaleString(undefined, options);
  const endStr = endDate.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });

  return `${startStr} – ${endStr}`;
};