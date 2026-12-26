import React from "react";

/** The title block at the top of a page: one h1, an optional line under it,
 *  and optional actions (buttons or links) that wrap below on a phone.
 *
 *  <PageHeader title="Next two weeks" subtitle="Events with open spots come first."
 *              actions={<Link className="btn btn-primary" to="...">Schedule an event</Link>} />
 */
function PageHeader({ title, subtitle, actions }) {
  return (
    <div className="page-header">
      <div className="page-header__text">
        <h1 className="page-header__title">{title}</h1>
        {subtitle ? <p className="page-header__subtitle">{subtitle}</p> : null}
      </div>
      {actions ? <div className="page-header__actions">{actions}</div> : null}
    </div>
  );
}

export default PageHeader;
