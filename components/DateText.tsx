import { formatDate } from "@/lib/date";

/** A `YYYY-MM-DD` date as "1 March 2026", readable by machines too. */
const DateText = ({ isoDate }: { isoDate: string }) => (
  <time dateTime={isoDate}>{formatDate(isoDate)}</time>
);
export default DateText;
