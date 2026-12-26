import React, { useContext, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import axios from "axios";
import { UserContext } from "../contexts/UserContext";
import FormError, { errorMessage } from "../components/FormError";
import SubmitButton from "../components/SubmitButton";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

const SignUpForm = () => {
  const { currentUser, setToken } = useContext(UserContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: "", password: "", first: "", last: "" });
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);
  // "Remember me" isn't sent to the API; it only decides where the token is kept.
  const [remember, setRemember] = useState(false);

  // Already signed in? Go home. (Declarative redirect: calling navigate()
  // during render is not allowed in React Router v6.)
  if (currentUser) return <Navigate to="/home" replace />;

  const handleChange = (evt) => {
    const { name, value } = evt.target;
    setFormData((item) => ({ ...item, [name]: value }));
  };

  const handleSubmit = async (evt) => {
    evt.preventDefault();
    setBusy(true);
    setFormError("");
    try {
      const result = await axios.post(`${BASE_URL}/users/`, formData);
      if (!result.data?.token) {
        setFormError("The server didn't send back a sign-in token. Please try again.");
        setBusy(false);
        return;
      }
      setToken(result.data.token, { remember });
      navigate("/home");
    } catch (e) {
      setFormError(errorMessage(e));
      setBusy(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-page__intro">
        <h1 className="auth-page__title">Create your account</h1>
        <p className="auth-page__subtitle">Sign up to see open spots and take the ones that fit you.</p>
      </div>
      <div className="serve-card">
        <FormError message={formError} />
        <form onSubmit={handleSubmit} className="serve-form">
          <div className="serve-form__row">
            <div>
              <label htmlFor="first" className="form-label">First name</label>
              <input type="text" className="form-control" autoComplete="given-name" id="first"
                name="first" required value={formData.first} onChange={handleChange} />
            </div>
            <div>
              <label htmlFor="last" className="form-label">Last name</label>
              <input type="text" className="form-control" autoComplete="family-name" id="last"
                name="last" required value={formData.last} onChange={handleChange} />
            </div>
          </div>
          <div>
            <label htmlFor="username" className="form-label">Email address</label>
            <input type="email" className="form-control" autoComplete="username" id="username"
              name="username" required aria-describedby="usernameHelp" value={formData.username}
              onChange={handleChange} />
            <div id="usernameHelp" className="form-text">We&rsquo;ll never share your email with anyone else.</div>
          </div>
          <div>
            <label htmlFor="password" className="form-label">Password</label>
            <input type="password" className="form-control" autoComplete="new-password" id="password"
              name="password" required aria-describedby="passwordHelp" value={formData.password}
              onChange={handleChange} />
            <div id="passwordHelp" className="form-text">5 to 20 characters.</div>
          </div>
          <div className="form-check">
            <input type="checkbox" className="form-check-input" id="remember" name="remember"
              checked={remember} onChange={(evt) => setRemember(evt.target.checked)} />
            <label className="form-check-label" htmlFor="remember">Remember me on this device</label>
          </div>
          <SubmitButton busy={busy} busyLabel="Creating your account…" className="btn btn-primary w-100">
            Create account
          </SubmitButton>
        </form>
      </div>
      <p className="auth-page__switch">
        Already have an account? <Link to="/signin">Sign in</Link>
      </p>
    </div>
  );
};

export default SignUpForm;
