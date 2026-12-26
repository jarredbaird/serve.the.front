import React from "react";

/** What a list shows when it has nothing in it yet: a short title, an
 *  optional line of help and an optional action.
 *
 *  <EmptyState title="No shifts yet" action={<Link to="/home">Find an open spot</Link>}>
 *    When you take a spot, it shows up here.
 *  </EmptyState>
 */
function EmptyState({ title, children, action }) {
  return (
    <div className="empty-state">
      <p className="empty-state__title">{title}</p>
      {children ? <p className="empty-state__body">{children}</p> : null}
      {action ? <div className="empty-state__action">{action}</div> : null}
    </div>
  );
}

export default EmptyState;
