export const getTodayDateString = () => new Date().toISOString().split("T")[0];

export const validateProjectDates = ({ startDate, endDate }) => {
  const today = getTodayDateString();

  if (startDate && startDate < today) {
    return "Start date cannot be earlier than today";
  }

  if (startDate && endDate && endDate < startDate) {
    return "End date cannot be earlier than start date";
  }

  return "";
};