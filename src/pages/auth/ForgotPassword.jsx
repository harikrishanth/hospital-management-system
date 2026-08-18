import { useState } from "react";
import { Link } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <>
      <h1>Reset your password</h1>
      <p className="auth-sub">We'll email you a link to reset it.</p>
      {sent ? (
        <div className="auth-error" style={{ background: "var(--color-success-soft)", color: "var(--color-success)" }}>
          If an account exists for {email}, a reset link is on its way.
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>Send reset link</button>
        </form>
      )}
      <div className="auth-foot">
        <Link to="/login">Back to sign in</Link>
      </div>
    </>
  );
}
