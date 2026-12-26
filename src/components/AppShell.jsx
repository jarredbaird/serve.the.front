import React, { useContext, useEffect, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { UserContext } from "../contexts/UserContext";
import RoleBadge from "./RoleBadge";

/** The frame around every page: the top bar (brand, menu, account) and <main>.
 *
 *  Admins see admin mode on admin pages: a gold band across the top, an Admin
 *  badge, the admin menu and a "Switch to volunteer view" link. Everywhere else
 *  they see the volunteer menu with an "Admin" link. Below the lg breakpoint
 *  the menu folds behind a button. */

// Pages that belong to admin mode (AdminRoute guards each one).
const ADMIN_PATHS = ["/home/admin", "/event-templates", "/users/qualify"];

const VOLUNTEER_LINKS = [{ to: "/home", label: "Home", end: true }];

const ADMIN_LINKS = [
  { to: "/home/admin", label: "Dashboard", end: true },
  { to: "/event-templates/schedule", label: "Schedule" },
  { to: "/event-templates/view", label: "Templates" },
  { to: "/event-templates/create", label: "New template" },
  { to: "/users/qualify", label: "Training" },
];

const SIGNED_OUT_LINKS = [
  { to: "/signin", label: "Sign in" },
  { to: "/signup", label: "Sign up" },
];

function isAdminPath(pathname) {
  return ADMIN_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

function initials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

function AppShell({ children }) {
  const { currentUser, setCurrentUser, setToken } = useContext(UserContext);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the phone menu whenever the page changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const adminMode = !!currentUser?.isAdmin && isAdminPath(pathname);
  const links = !currentUser ? SIGNED_OUT_LINKS : adminMode ? ADMIN_LINKS : VOLUNTEER_LINKS;

  const signOut = () => {
    setCurrentUser(null);
    setToken(null);
    navigate("/signin");
  };

  return (
    <div className={`app-shell${adminMode ? " app-shell--admin" : ""}`}>
      <a className="visually-hidden-focusable app-skip-link" href="#main">
        Skip to content
      </a>
      <header className="app-header">
        <div className="app-header__inner">
          <div className="app-header__brand">
            <NavLink className="app-brand" to={adminMode ? "/home/admin" : "/home"}>
              serve.
            </NavLink>
            {adminMode ? <RoleBadge role="admin" /> : null}
          </div>

          <button
            type="button"
            className="app-header__toggle"
            aria-expanded={menuOpen}
            aria-controls="app-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>

          <div id="app-menu" className={`app-header__menu${menuOpen ? " is-open" : ""}`}>
            <nav aria-label={adminMode ? "Admin" : "Main"}>
              <ul className="app-nav">
                {links.map(({ to, label, end }) => (
                  <li key={to}>
                    <NavLink className="app-nav__link" to={to} end={end}>
                      {label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            {currentUser ? (
              <div className="app-header__account">
                {currentUser.isAdmin ? (
                  <NavLink className="app-header__switch" to={adminMode ? "/home" : "/home/admin"} end>
                    {adminMode ? "Switch to volunteer view" : "Admin"}
                  </NavLink>
                ) : null}
                <span className="app-avatar" aria-hidden="true">
                  {initials(currentUser.uName)}
                </span>
                <button type="button" className="app-header__signout" onClick={signOut}>
                  Sign out
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </header>

      <main id="main" className="app-main" tabIndex={-1}>
        {children}
      </main>
    </div>
  );
}

export default AppShell;
