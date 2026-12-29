import React, { useContext, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import axios from "axios";
import { UserContext } from "../contexts/UserContext";
import FormError, { errorMessage } from "../components/FormError";
import SubmitButton from "../components/SubmitButton";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

const SignInForm = () => {
  const { currentUser, setToken } = useContext(UserContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: "", password: "" });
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
      const result = await axios.post(`${BASE_URL}/auth/get-token`, formData);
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
        <h1 className="auth-page__title">Sign in</h1>
        <p className="auth-page__subtitle">Welcome back. Your team is counting on you.</p>
      </div>
      <div className="serve-card">
        <FormError message={formError} />
        <form onSubmit={handleSubmit} className="serve-form">
          <div>
            <label htmlFor="username" className="form-label">Email address</label>
            <input type="email" className="form-control" autoComplete="username" id="username"
              name="username" required value={formData.username} onChange={handleChange} />
          </div>
          <div>
            <label htmlFor="password" className="form-label">Password</label>
            <input type="password" className="form-control" autoComplete="current-password" id="password"
              name="password" required value={formData.password} onChange={handleChange} />
            <div className="form-text"><Link to="/forgot-password">Forgot password?</Link></div>
          </div>
          <div className="form-check">
            <input type="checkbox" className="form-check-input" id="remember" name="remember"
              checked={remember} onChange={(evt) => setRemember(evt.target.checked)} />
            <label className="form-check-label" htmlFor="remember">Remember me on this device</label>
          </div>
          <SubmitButton busy={busy} busyLabel="Signing you in…" className="btn btn-primary w-100">
            Sign in
          </SubmitButton>
        </form>
      </div>
      <p className="auth-page__switch">
        New to serve.? <Link to="/signup">Create an account</Link>
      </p>
    </div>
  );
};

export default SignInForm;
