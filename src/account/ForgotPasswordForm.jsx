import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import FormError, { errorMessage } from "../components/FormError";
import SubmitButton from "../components/SubmitButton";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

/** Asks for an email address and has the API send a reset link (CU-1k5vxj9fudk).
 *  The API answers the same whether or not the address has an account. */
const ForgotPasswordForm = () => {
  const [username, setUsername] = useState("");
  const [formError, setFormError] = useState("");
  const [sentMessage, setSentMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (evt) => {
    evt.preventDefault();
    setBusy(true);
    setFormError("");
    setSentMessage("");
    try {
      const result = await axios.post(`${BASE_URL}/auth/forgot-password`, { username });
      setSentMessage(result.data.message);
    } catch (e) {
      setFormError(errorMessage(e));
    }
    setBusy(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-page__intro">
        <h1 className="auth-page__title">Forgot your password?</h1>
        <p className="auth-page__subtitle">We&rsquo;ll email you a link to pick a new one.</p>
      </div>
      <div className="serve-card">
        <FormError message={formError} />
        {sentMessage ? (
          <div className="alert alert-success" role="status">{sentMessage}</div>
        ) : null}
        <form onSubmit={handleSubmit} className="serve-form">
          <div>
            <label htmlFor="username" className="form-label">Email address</label>
            <input type="email" className="form-control" autoComplete="username" id="username"
              name="username" required value={username}
              onChange={(evt) => setUsername(evt.target.value)} />
          </div>
          <SubmitButton busy={busy} busyLabel="Sending the link…" className="btn btn-primary w-100">
            {sentMessage ? "Send it again" : "Email me a link"}
          </SubmitButton>
        </form>
      </div>
      <p className="auth-page__switch">
        Remembered it? <Link to="/signin">Sign in</Link>
      </p>
    </div>
  );
};

export default ForgotPasswordForm;
