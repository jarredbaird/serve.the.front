import React from "react";

/** A small pill that says which mode someone is in. The admin badge uses the
 *  gold admin fill (navy text on gold, 4.8:1).  <RoleBadge role="admin" /> */
const LABELS = { admin: "Admin", volunteer: "Volunteer" };

function RoleBadge({ role = "admin" }) {
  return <span className={`role-badge role-badge--${role}`}>{LABELS[role] ?? role}</span>;
}

export default RoleBadge;
