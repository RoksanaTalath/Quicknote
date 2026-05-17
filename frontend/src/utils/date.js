import { format, formatDistanceToNow, parseISO } from "date-fns";

/**
 * "3 minutes ago" / "2 days ago"
 */
export function timeAgo(isoString) {
  try {
    return formatDistanceToNow(parseISO(isoString), { addSuffix: true });
  } catch {
    return isoString;
  }
}

/**
 * "May 16, 2026 · 14:30"
 */
export function fullDate(isoString) {
  try {
    return format(parseISO(isoString), "MMM d, yyyy · HH:mm");
  } catch {
    return isoString;
  }
}
