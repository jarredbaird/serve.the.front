// Data shaping for the admin dashboard (CU-86bd4axd7).

const DAY = 24 * 60 * 60 * 1000;

/**
 * From GET /scheduled-events/roles, the events that haven't ended and start
 * within `days` days, each with its filled count and the roles still open.
 * Sorted with the most open spots first, then by date.
 */
export function upcomingNeeds(scheduledEvents, { days = 14, now = Date.now() } = {}) {
  const until = now + days * DAY;
  return scheduledEvents
    .filter((e) => new Date(e.endTime ?? e.startTime).getTime() > now)
    .filter((e) => new Date(e.startTime).getTime() <= until)
    .map((e) => {
      const slots = (e.requiredRoles ?? []).filter((r) => r.rId != null);
      const open = slots.filter((r) => r.uId == null);
      return { ...e, slots, open, filled: slots.length - open.length, total: slots.length };
    })
    .sort((a, b) => b.open.length - a.open.length || new Date(a.startTime) - new Date(b.startTime));
}

/** "low" under half filled, "partial" otherwise, "full" when nothing is open. */
export function fillLevel({ filled, total }) {
  if (total === 0 || filled === total) return "full";
  return filled / total < 0.5 ? "low" : "partial";
}

/** "Wed, Dec 23" */
export function shortDate(iso) {
  return new Date(iso).toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
}

/** "10:30 AM" */
export function timeOf(iso) {
  return new Date(iso).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
}
