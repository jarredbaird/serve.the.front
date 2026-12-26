// Formatting and data helpers for the volunteer home (CU-86bd4axcz).

/** "SUN", "20", "DEC" for the date tile, in the viewer's own time zone. */
export function dateTileParts(iso) {
  const d = new Date(iso);
  return {
    weekday: d.toLocaleDateString(undefined, { weekday: "short" }).toUpperCase(),
    day: d.toLocaleDateString(undefined, { day: "numeric" }),
    month: d.toLocaleDateString(undefined, { month: "short" }).toUpperCase(),
  };
}

/** "10:30 AM" */
export function timeOf(iso) {
  return new Date(iso).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
}

/** "Wed, Dec 23" */
export function shortDate(iso) {
  return new Date(iso).toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
}

/** True while an event hasn't ended yet. */
export function isUpcoming(event, now = Date.now()) {
  return new Date(event.endTime ?? event.startTime).getTime() > now;
}

/** The API's own error sentence when it sent one, else the network message. */
export function apiMessage(err) {
  return err?.response?.data?.error?.message ?? err?.message ?? "Something went wrong.";
}

/**
 * From GET /schedule-user/:uId (scheduled events with the roles this person
 * is trained for), keep only the spots nobody has taken yet. Events with no
 * open spot drop out.
 */
export function openSpots(qualifiedEvents) {
  return qualifiedEvents
    .filter((event) => isUpcoming(event))
    .map((event) => ({
      ...event,
      openRoles: (event.requiredRoles ?? []).filter((role) => role.etrrId && !role.uIdScheduled),
    }))
    .filter((event) => event.openRoles.length > 0);
}

/**
 * The person's upcoming shifts from GET /scheduled-users/:uId. That list has no
 * slot id (etrrId), which "I can't make it" needs, so take it from the
 * matching slot in the qualified list when there is one.
 */
export function upcomingShifts(signedUp, qualifiedEvents, uId) {
  const mySlots = [];
  for (const event of qualifiedEvents) {
    for (const role of event.requiredRoles ?? []) {
      if (role.uIdScheduled === uId) mySlots.push({ seId: event.seId, rTitle: role.rTitle, etrrId: role.etrrId });
    }
  }
  const used = new Set();
  return signedUp
    .filter((shift) => isUpcoming(shift))
    .map((shift) => {
      const slot = mySlots.find(
        (s) => s.seId === shift.seId && s.rTitle === shift.rTitle && !used.has(s.etrrId)
      );
      if (slot) used.add(slot.etrrId);
      return { ...shift, etrrId: slot?.etrrId ?? null };
    });
}
