import React from "react";

/** A white panel with the shared border, radius and shadow.
 *  Pass `title` for a heading inside it, and `as` to change the outer tag
 *  (a section by default; use "article" for one item in a list).
 *
 *  <Card title="Your next shifts">...</Card>
 *  <Card as="article" flush>...</Card>   // flush: no padding, for lists that run edge to edge
 */
function Card({ as: Tag = "section", title, headingLevel = 2, flush = false, className = "", children, ...rest }) {
  const Heading = `h${headingLevel}`;
  const classes = ["serve-card", flush ? "serve-card--flush" : "", className].filter(Boolean).join(" ");
  return (
    <Tag className={classes} {...rest}>
      {title ? <Heading className="serve-card__title">{title}</Heading> : null}
      {children}
    </Tag>
  );
}

export default Card;
