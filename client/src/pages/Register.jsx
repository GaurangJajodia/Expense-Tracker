import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthForm from "../components/AuthForm.jsx";
import { apiRequest } from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function Register() {
  const [message, setMessage] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleRegister(form) {
    try {
      const data = await apiRequest("/auth/register", { method: "POST", body: JSON.stringify(form) });
      login(data);
      navigate("/");
    } catch (error) {
      setMessage(error.message);
    }
  }

  return <AuthForm mode="register" onSubmit={handleRegister} message={message} />;
}
