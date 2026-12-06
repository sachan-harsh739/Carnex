/*
 * Date-range helper for the Day / Week / Month / Year switcher on Fees.
 * `off` is how many periods back from today (0 = current, -1 = previous…).
 * Returns { from, to, label } where `to` is exclusive.
 */

const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTH = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export const shortDate = (d) => `${d.getDate()} ${MON[d.getMonth()]}`;

export function periodRange(mode, off, today) {
  let from;
  let to;
  let label;
  if (mode === "day") {
    from = new Date(today);
    from.setDate(from.getDate() + off);
    to = new Date(from);
    to.setDate(to.getDate() + 1);
    label = (off === 0 ? "Today · " : "") + shortDate(from) + " " + from.getFullYear();
  } else if (mode === "week") {
    // Weeks start on Monday.
    from = new Date(today);
    from.setDate(from.getDate() - ((from.getDay() + 6) % 7) + 7 * off);
    to = new Date(from);
    to.setDate(to.getDate() + 7);
    const last = new Date(to);
    last.setDate(last.getDate() - 1);
    label = (off === 0 ? "This week · " : "") + shortDate(from) + " – " + shortDate(last) + " " + last.getFullYear();
  } else if (mode === "month") {
    from = new Date(today.getFullYear(), today.getMonth() + off, 1);
    to = new Date(from.getFullYear(), from.getMonth() + 1, 1);
    label = MONTH[from.getMonth()] + " " + from.getFullYear();
  } else {
    from = new Date(today.getFullYear() + off, 0, 1);
    to = new Date(from.getFullYear() + 1, 0, 1);
    label = "Year " + from.getFullYear();
  }
  return { from, to, label };
}
