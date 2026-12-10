import { useState } from "react";
import { Link } from "react-router-dom";
import Message from "./Message.jsx";

export default function AuthForm({ mode, onSubmit, message }) {
  const isRegister = mode === "register";
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit(form);
  }

  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <div className="brand-mark">Expense Tracker</div>
        <h1>{isRegister ? "Create your account" : "Welcome back"}</h1>
        <p className="muted">{isRegister ? "Sign up to get started." : "Log in to continue."}</p>
        {isRegister && (
          <label>
            Name
            <input name="name" value={form.name} onChange={updateField} placeholder="Your name" required />
          </label>
        )}
        <label>
          Email
          <input name="email" type="email" value={form.email} onChange={updateField} placeholder="you@example.com" required />
        </label>
        <label>
          Password
          <input name="password" type="password" minLength="6" value={form.password} onChange={updateField} placeholder="At least 6 characters" required />
        </label>
        <button className="primary-button" type="submit">{isRegister ? "Create account" : "Log in"}</button>
        <Message type="error">{message}</Message>
        <p className="auth-switch">
          {isRegister ? "Already have an account? " : "New here? "}
          <Link to={isRegister ? "/login" : "/register"}>{isRegister ? "Log in" : "Create an account"}</Link>
        </p>
      </form>
    </main>
  );
}
