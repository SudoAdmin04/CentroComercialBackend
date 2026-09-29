export function getFormattedDates(
  startDate: string,
  endDate: string,
): {
  startDate: Date;
  endDate: Date;
} {
  const formattedStartDate = new Date(`${startDate} 00:00:00`);
  const formattedEndDate = new Date(`${endDate} 23:59:59`);

  return { startDate: formattedStartDate, endDate: formattedEndDate };
}
