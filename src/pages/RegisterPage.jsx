import React, { useContext } from "react";
import { register } from "../utils/network-data";
import { useNavigate, Link } from "react-router-dom";
import useInput from "../hooks/useInput";
import { LanguageContext } from "../contexts/LanguageContext";

function RegisterPage({ setUser }) {
  const [name, onNameChange, setName] = useInput("");
  const [email, onEmailChange, setEmail] = useInput("");
  const [password, onPasswordChange, setPassword] = useInput("");
  const [confirm, onConfirmChange, setConfirm] = useInput("");
  const { language } = useContext(LanguageContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirm) {
      alert("Password dan confirm password tidak sama!");
      return;
    }

    if (password.length < 6) {
      alert("Password minimal 6 karakter!");
      return;
    }
    const { error } = await register({ name, email, password });
    if (!error) {
      alert("Registrasi sukses! silakan login.");

      setName("");
      setEmail("");
      setPassword("");
      setConfirm("");
      navigate("/login");
    } else {
      alert(error.message || "Registrasi gagal!");
    }
  };

  return (
    <div className="auth-page">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          type="text"
          placeholder="Nama"
          value={name}
          onChange={onNameChange}
          required
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={email}
          onChange={onEmailChange}
          required
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          value={password}
          onChange={onPasswordChange}
          required
        />

        <input
          name="confirm"
          type="password"
          placeholder="Confirm Password"
          value={confirm}
          onChange={onConfirmChange}
          className="auth-input password-input"
        />

        <button type="submit">
          {language === "id" ? "Daftar" : "Sign Up"}
        </button>
      </form>
      <p>
        {language === "id" ? "Sudah punya akun?" : "Already have an account?"}{" "}
        <Link to="/login">
          {language === "id" ? "Masuk di sini" : "Login here"}
        </Link>
      </p>
    </div>
  );
}

export default RegisterPage;
