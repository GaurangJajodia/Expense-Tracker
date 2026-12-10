import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthForm from "../components/AuthForm.jsx";
import { apiRequest } from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const [message, setMessage] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleLogin(form) {
    try {
      const data = await apiRequest("/auth/login", { method: "POST", body: JSON.stringify(form) });
      login(data);
      navigate("/");
    } catch (error) {
      setMessage(error.message);
    }
  }

  return <AuthForm mode="login" onSubmit={handleLogin} message={message} />;
}
