import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { DataContext } from "../contexts/DataContext";
import PageHeader from "../components/PageHeader";
import Card from "../components/Card";
import EmptyState from "../components/EmptyState";
import { fillLevel, shortDate, timeOf, upcomingNeeds } from "./dashboard";

const MAX_CHIPS = 5;

/** Admin dashboard (CU-86bd4axd7): the next two weeks of events, the ones
 *  with the most open spots first, plus the people on the team. */
function AdminDashboard() {
  const { scheduledRoles, users } = useContext(DataContext);
  const events = upcomingNeeds(scheduledRoles);
  const openCount = events.reduce((n, e) => n + e.open.length, 0);
  const needy = events.filter((e) => e.open.length > 0);
  const full = events.filter((e) => e.open.length === 0);

  return (
    <div className="admin-dashboard">
      <PageHeader
        title="Next two weeks"
        subtitle="Events with open spots come first."
        actions={
          <>
            <Link className="btn btn-outline-secondary" to="/event-templates/create">New template</Link>
            <Link className="btn btn-primary" to="/event-templates/schedule">Schedule an event</Link>
          </>
        }
      />

      <div className="stat-row">
        <Card className="stat">
          <p className="stat__label">Open spots</p>
          <p className={`stat__value${openCount ? " stat__value--alert" : ""}`}>{openCount}</p>
        </Card>
        <Card className="stat">
          <p className="stat__label">Events</p>
          <p className="stat__value">{events.length}</p>
        </Card>
        <Card className="stat">
          <p className="stat__label">People</p>
          <p className="stat__value">{users.length}</p>
        </Card>
      </div>

      <section className="admin-dashboard__section" aria-labelledby="needs-volunteers">
        <h2 id="needs-volunteers" className="admin-dashboard__heading">Needs volunteers</h2>
        {needy.length ? (
          needy.map((event) => <EventNeedCard key={event.seId} event={event} />)
        ) : (
          <EmptyState
            title={events.length ? "Every spot is filled" : "Nothing on the schedule"}
            action={events.length ? null : <Link to="/event-templates/schedule">Schedule an event</Link>}>
            {events.length
              ? "All the events in the next two weeks have a volunteer in every role."
              : "No events start in the next two weeks."}
          </EmptyState>
        )}
      </section>

      {full.length ? (
        <section className="admin-dashboard__section" aria-labelledby="all-set">
          <h2 id="all-set" className="admin-dashboard__heading">All set</h2>
          {full.map((event) => <EventNeedCard key={event.seId} event={event} />)}
        </section>
      ) : null}

      <section className="admin-dashboard__section" aria-labelledby="people">
        <h2 id="people" className="admin-dashboard__heading">People</h2>
        {users.length ? (
          <Card flush>
            <ul className="people-list">
              {users.map((user) => (
                <li key={user.uId} className="people-list__item">
                  <div>
                    <div className="people-list__name">{user.uName}</div>
                    <div className="people-list__email">{user.username}</div>
                  </div>
                  <div className="chip-row">
                    {(user.qualifiedRoles ?? [])
                      .filter((r) => r.rId != null)
                      .map((r) => (
                        <span key={r.rId} className="chip">{r.rTitle}</span>
                      ))}
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        ) : (
          <EmptyState title="No one has signed up yet" />
        )}
      </section>
    </div>
  );
}

function EventNeedCard({ event }) {
  const level = fillLevel(event);
  const shown = event.open.slice(0, MAX_CHIPS);
  const more = event.open.length - shown.length;
  const percent = event.total ? Math.round((event.filled / event.total) * 100) : 100;

  return (
    <Card as="article" className="need-card">
      <div className="need-card__main">
        <div className="need-card__title-row">
          <h3 className="need-card__title">{event.etName}</h3>
          <span className="need-card__when">
            {shortDate(event.startTime)} · {timeOf(event.startTime)}
            {event.location ? ` · ${event.location}` : ""}
          </span>
        </div>
        <div className="need-card__fill">
          <div className="fill-bar" aria-hidden="true">
            <div className={`fill-bar__value fill-bar__value--${level}`} style={{ width: `${percent}%` }} />
          </div>
          <span><strong>{event.filled} of {event.total}</strong> filled</span>
        </div>
        {event.open.length ? (
          <div className="chip-row" aria-label="Still needed">
            {shown.map((role, i) => (
              <span key={`${role.rId}-${i}`} className="chip">{role.rTitle}</span>
            ))}
            {more > 0 ? <span className="chip">+{more} more</span> : null}
          </div>
        ) : null}
        <details className="need-card__details">
          <summary>Who&rsquo;s serving</summary>
          <ul>
            {event.slots.map((role, i) => (
              <li key={`${role.rId}-${i}`}>
                <span className="need-card__role">{role.rTitle}</span>
                {role.mName ? <span className="need-card__ministry"> · {role.mName}</span> : null}
                {": "}
                {role.uName ? role.uName : <em className="need-card__open">open</em>}
              </li>
            ))}
          </ul>
        </details>
      </div>
    </Card>
  );
}

export default AdminDashboard;
