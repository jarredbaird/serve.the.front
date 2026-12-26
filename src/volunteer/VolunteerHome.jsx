import React, { useCallback, useContext, useEffect, useState } from "react";
import axios from "axios";
import { UserContext } from "../contexts/UserContext";
import PageHeader from "../components/PageHeader";
import Card from "../components/Card";
import EmptyState from "../components/EmptyState";
import { apiMessage, dateTileParts, openSpots, shortDate, timeOf, upcomingShifts } from "./schedule";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

/** Volunteer home (CU-86bd4axcz): "Your next shifts" first, then the open
 *  spots this person is trained for, each with a one-tap take / give back. */
function VolunteerHome() {
  const { currentUser } = useContext(UserContext);
  const uId = currentUser.uId;

  const [shifts, setShifts] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [actionError, setActionError] = useState("");
  const [busySlot, setBusySlot] = useState(null); // "seId-etrrId" while its request runs

  const load = useCallback(async () => {
    try {
      const [signedUp, qualified] = await Promise.all([
        axios.get(`${BASE_URL}/scheduled-users/${uId}`).then((r) => r.data),
        axios.get(`${BASE_URL}/schedule-user/${uId}`).then((r) => r.data),
      ]);
      setShifts(upcomingShifts(signedUp, qualified, uId));
      setEvents(openSpots(qualified));
      setLoadError("");
    } catch (err) {
      setLoadError(apiMessage(err));
    } finally {
      setLoading(false);
    }
  }, [uId]);

  useEffect(() => {
    load();
  }, [load]);

  const changeSlot = async (method, seId, etrrId) => {
    const key = `${seId}-${etrrId}`;
    setBusySlot(key);
    setActionError("");
    try {
      const body = { seId, etrrId, uId };
      if (method === "take") await axios.post(`${BASE_URL}/scheduled-users/`, body);
      else await axios.delete(`${BASE_URL}/scheduled-users/`, { data: body });
      await load();
    } catch (err) {
      setActionError(apiMessage(err));
    } finally {
      setBusySlot(null);
    }
  };

  const firstName = (currentUser.uName ?? "").split(" ")[0];
  const spotCount = events.reduce((n, e) => n + e.openRoles.length, 0);
  const subtitle = loading
    ? "Loading your schedule…"
    : `You're on for ${shifts.length} ${shifts.length === 1 ? "shift" : "shifts"}. ` +
      (spotCount
        ? `There ${spotCount === 1 ? "is 1 open spot" : `are ${spotCount} open spots`} you could take.`
        : "There are no open spots for your roles right now.");

  return (
    <div className="volunteer-home">
      <PageHeader title={firstName ? `Welcome back, ${firstName}` : "Welcome back"} subtitle={subtitle} />

      {loadError ? (
        <div className="alert alert-danger" role="alert">{loadError}</div>
      ) : null}
      {actionError ? (
        <div className="alert alert-danger" role="alert">{actionError}</div>
      ) : null}

      <section className="volunteer-home__section" aria-labelledby="my-shifts">
        <h2 id="my-shifts" className="volunteer-home__heading">Your next shifts</h2>
        {loading ? null : shifts.length ? (
          <div className="shift-grid">
            {shifts.map((shift) => {
              const tile = dateTileParts(shift.startTime);
              const key = `${shift.seId}-${shift.etrrId}`;
              return (
                <Card as="article" key={`${shift.seId}-${shift.rId}-${shift.etrrId}`} className="shift-card">
                  <div className="date-tile" aria-hidden="true">
                    <span className="date-tile__weekday">{tile.weekday}</span>
                    <span className="date-tile__day">{tile.day}</span>
                    <span className="date-tile__month">{tile.month}</span>
                  </div>
                  <div className="shift-card__body">
                    <h3 className="shift-card__role">{shift.rTitle}</h3>
                    <p className="shift-card__when">
                      <span className="visually-hidden">{shortDate(shift.startTime)}, </span>
                      {shift.etName} · {timeOf(shift.startTime)}
                    </p>
                    {shift.location ? <p className="shift-card__where">{shift.location}</p> : null}
                    {shift.etrrId ? (
                      <button
                        type="button"
                        className="btn btn-outline-secondary shift-card__action"
                        disabled={busySlot === key}
                        onClick={() => changeSlot("giveBack", shift.seId, shift.etrrId)}>
                        {busySlot === key ? "Removing you…" : "I can't make it"}
                      </button>
                    ) : null}
                  </div>
                </Card>
              );
            })}
          </div>
        ) : (
          <EmptyState title="You're not on the schedule yet">
            Take an open spot below and it shows up here.
          </EmptyState>
        )}
      </section>

      <section className="volunteer-home__section" aria-labelledby="open-spots">
        <div className="volunteer-home__heading-row">
          <h2 id="open-spots" className="volunteer-home__heading">Open spots you can take</h2>
          <span className="volunteer-home__hint">Only roles you&rsquo;re trained for</span>
        </div>
        {loading ? null : events.length ? (
          <Card flush className="spot-list">
            {events.map((event) => (
              <div key={event.seId} className="spot-list__group">
                <h3 className="spot-list__event">
                  {shortDate(event.startTime)} · {event.etName} · {timeOf(event.startTime)}
                  {event.location ? ` · ${event.location}` : ""}
                </h3>
                <ul className="spot-list__roles">
                  {event.openRoles.map((role) => {
                    const key = `${event.seId}-${role.etrrId}`;
                    return (
                      <li key={role.etrrId} className="spot-list__role">
                        <span className="spot-list__title">{role.rTitle}</span>
                        <button
                          type="button"
                          className="btn btn-primary"
                          disabled={busySlot === key}
                          aria-label={`Take the ${role.rTitle} spot on ${shortDate(event.startTime)}`}
                          onClick={() => changeSlot("take", event.seId, role.etrrId)}>
                          {busySlot === key ? "Saving…" : "Take this spot"}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </Card>
        ) : (
          <EmptyState title="No open spots right now">
            When a spot opens up for a role you&rsquo;re trained for, it shows up here.
          </EmptyState>
        )}
      </section>
    </div>
  );
}

export default VolunteerHome;
