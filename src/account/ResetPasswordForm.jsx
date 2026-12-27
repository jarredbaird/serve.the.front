import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { UserContext } from "../contexts/UserContext";
import FormError, { errorMessage } from "../components/FormError";
import SubmitButton from "../components/SubmitButton";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

const tokenFrom = (hash) => new URLSearchParams(hash.replace(/^#/, "")).get("token") ?? "";

/** Where an emailed reset link lands: /reset-password#token=... (CU-1k5vxj9fudk) */
const ResetPasswordForm = () => {
  const { setCurrentUser, setToken: setAuthToken } = useContext(UserContext);
  const { hash, pathname } = useLocation();
  const navigate = useNavigate();
  const [token, setToken] = useState(() => tokenFrom(hash));
  const [password, setPassword] = useState("");
  const [formError, setFormError] = useState("");
  const [doneMessage, setDoneMessage] = useState("");
  const [busy, setBusy] = useState(false);

  // Keep the token in memory only: take it out of the address bar and history.
  // (Also runs if another reset link is opened while this page is showing.)
  useEffect(() => {
    const fromLink = tokenFrom(hash);
    if (!fromLink) return;
    setToken(fromLink);
    setFormError("");
    setDoneMessage("");
    navigate(pathname, { replace: true });
  }, [hash, pathname, navigate]);

  const handleSubmit = async (evt) => {
    evt.preventDefault();
    setBusy(true);
    setFormError("");
    try {
      const result = await axios.post(`${BASE_URL}/auth/reset-password`, { token, password });
      setPassword("");
      setDoneMessage(result.data.message);
      // Whoever was signed in on this device signs in again with the new password.
      setCurrentUser(null);
      setAuthToken(null);
    } catch (e) {
      setFormError(errorMessage(e));
    }
    setBusy(false);
  };

  let body;
  if (doneMessage) {
    body = (
      <>
        <div className="alert alert-success" role="status">{doneMessage}</div>
        <Link className="btn btn-primary w-100" to="/signin">Sign in</Link>
      </>
    );
  } else if (!token) {
    body = (
      <>
        <p>This page needs the link from your reset email. Open the link again, or ask for a new one.</p>
        <Link className="btn btn-primary w-100" to="/forgot-password">Get a new link</Link>
      </>
    );
  } else {
    body = (
      <form onSubmit={handleSubmit} className="serve-form">
        <div>
          <label htmlFor="password" className="form-label">New password</label>
          <input type="password" className="form-control" autoComplete="new-password" id="password"
            name="password" required aria-describedby="passwordHelp" value={password}
            onChange={(evt) => setPassword(evt.target.value)} />
          <div id="passwordHelp" className="form-text">5 to 20 characters.</div>
        </div>
        <SubmitButton busy={busy} busyLabel="Saving your password…" className="btn btn-primary w-100">
          Save new password
        </SubmitButton>
      </form>
    );
  }

  return (
    <div className="auth-page">
      <div className="auth-page__intro">
        <h1 className="auth-page__title">Pick a new password</h1>
      </div>
      <div className="serve-card">
        <FormError message={formError} />
        {body}
      </div>
      {doneMessage || !token ? null : (
        <p className="auth-page__switch">
          Link not working? <Link to="/forgot-password">Get a new one</Link>
        </p>
      )}
    </div>
  );
};

export default ResetPasswordForm;
