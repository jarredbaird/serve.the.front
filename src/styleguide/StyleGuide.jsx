import React from "react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import Card from "../components/Card";
import EmptyState from "../components/EmptyState";
import RoleBadge from "../components/RoleBadge";

// Dev-only reference page for the design tokens (route: /styleguide).
// Not shipped in production builds — see routes/Routes.jsx.

const swatches = [
  {
    group: "Navy (primary)",
    colors: [
      ["navy-50", "#EEF2F7"], ["navy-100", "#D6E0EC"], ["navy-200", "#AFC1D8"],
      ["navy-300", "#7F9BBE"], ["navy-400", "#3E6A9E"], ["navy-500", "#2B5281"],
      ["navy-600", "#1F3A5F", "primary"], ["navy-700", "#182E4C"],
      ["navy-800", "#13243B"], ["navy-900", "#0C1726"],
    ],
  },
  {
    group: "Gold (admin accent)",
    colors: [
      ["gold-50", "#FBF4E2"], ["gold-100", "#F5E3B5"], ["gold-200", "#EBCB7A"],
      ["gold-300", "#DDB04A"], ["gold-400", "#C99A22"], ["gold-500", "#B8860B", "admin fill"],
      ["gold-600", "#9F7409"], ["gold-700", "#8A6508", "admin text"],
      ["gold-800", "#6E5006"], ["gold-900", "#4F3904"],
    ],
  },
  {
    group: "Neutrals and status",
    colors: [
      ["neutral-50", "#FAF7F2", "background"], ["neutral-100", "#F2EDE4"],
      ["neutral-200", "#E5DFD3", "border"], ["neutral-600", "#5B6472", "muted text"],
      ["neutral-900", "#1F2937", "body text"], ["green-600", "#2E7D4F", "success"],
      ["red-600", "#B3261E", "danger"],
    ],
  },
];

// Pick readable label text for a swatch (WCAG relative luminance).
function labelColor(hex) {
  const lin = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const [r, g, b] = hex.match(/\w\w/g).map((x) => lin(parseInt(x, 16) / 255));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.25 ? "#0C1726" : "#FFFFFF";
}

const StyleGuide = () => (
  <div className="container py-4">
    <h1>Style guide</h1>
    <p className="text-secondary">
      Palette A · Sanctuary. Tokens live in <code>src/styles/_tokens.scss</code>;
      Bootstrap is themed from them in <code>src/styles/theme.scss</code>.
    </p>

    {swatches.map(({ group, colors }) => (
      <section key={group} className="mb-4">
        <h2 className="h5">{group}</h2>
        <div className="d-flex flex-wrap gap-2">
          {colors.map(([name, hex, role]) => (
            <div
              key={name}
              className="rounded p-2"
              style={{ background: hex, color: labelColor(hex), width: 120, border: "1px solid #E5DFD3" }}>
              <div className="small fw-semibold">{name}</div>
              <div className="small">{hex}</div>
              {role && <div className="small fst-italic">{role}</div>}
            </div>
          ))}
        </div>
      </section>
    ))}

    <section className="mb-4">
      <h2 className="h5">Type</h2>
      <h1 className="mb-1">Heading 1 · Outfit</h1>
      <h2 className="mb-1">Heading 2 · Sunday Morning Service</h2>
      <h3 className="mb-2">Heading 3 · Open roles</h3>
      <p className="mb-1">
        Body · Inter. Sign up for a role and it shows on your schedule.
      </p>
      <p className="text-secondary small">Muted small text for helper copy.</p>
    </section>

    <section className="mb-4">
      <h2 className="h5">Buttons and badges</h2>
      <div className="d-flex flex-wrap gap-2 mb-3">
        <button className="btn btn-primary">Sign up</button>
        <button className="btn btn-outline-primary">View details</button>
        <button className="btn btn-admin">Admin action</button>
        <button className="btn btn-success">Confirm</button>
        <button className="btn btn-danger">Unsign up</button>
        <button className="btn btn-light">Cancel</button>
      </div>
      <div className="d-flex flex-wrap gap-2 align-items-center">
        <span className="badge text-bg-admin">Admin</span>
        <span className="badge text-bg-primary">Vocals</span>
        <span className="badge text-bg-light">Open</span>
        <span className="text-admin fw-semibold">Admin text (gold-700)</span>
      </div>
    </section>

    <section className="mb-4">
      <h2 className="h5">Shared components</h2>
      <div className="d-flex flex-column gap-3">
        <PageHeader
          title="Welcome back, Sam"
          subtitle="PageHeader: one h1, a line under it and optional actions."
          actions={<Link className="btn btn-primary" to="/home">An action</Link>}
        />
        <Card title="Card with a title">
          <p className="mb-0">Card: the shared white panel. Use <code>as=&quot;article&quot;</code> for an item in a list.</p>
        </Card>
        <EmptyState title="No shifts yet" action={<Link to="/home">Find an open spot</Link>}>
          EmptyState: what a list shows when it has nothing in it.
        </EmptyState>
        <div className="d-flex gap-2 align-items-center">
          <RoleBadge role="admin" /> <RoleBadge role="volunteer" />
        </div>
      </div>
    </section>

    <section className="mb-4">
      <h2 className="h5">Card, form and alerts</h2>
      <div className="row g-3">
        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h3 className="card-title h5">Sun Dec 14 · Sunday Morning Service</h3>
              <p className="card-text text-secondary mb-2">Main Auditorium</p>
              <div className="d-flex justify-content-between align-items-center">
                <span>Sound · <em>no one yet</em></span>
                <button className="btn btn-primary btn-sm">Sign up</button>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <label className="form-label" htmlFor="sg-email">Email address</label>
          <input id="sg-email" className="form-control mb-2" placeholder="name@church.org" />
          <div className="alert alert-admin py-2 mb-2">You&rsquo;re in admin mode.</div>
          <div className="alert alert-danger py-2 mb-0">That slot was just taken.</div>
        </div>
      </div>
    </section>
  </div>
);

export default StyleGuide;
