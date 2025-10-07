import React, { useContext } from "react";
import { login, putAccessToken, getUserLogged } from "../utils/network-data";
import { useNavigate, Link } from "react-router-dom";
import useInput from "../hooks/useInput";
import { LanguageContext } from "../contexts/LanguageContext";
import { use } from "react";

function LoginPage({ setUser }) {
  const [email, onEmailChange, setEmail] = useInput("");
  const [password, onPasswordChange, setPassword] = useInput("");
  const { language } = useContext(LanguageContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { error, data } = await login({ email, password });

    if (error) {
      alert(error.message || "Login gagal!");
      return;
    }

    putAccessToken(data.accessToken);
    const { data: userData } = await getUserLogged();
    setUser(userData);
    setEmail("");
    setPassword("");
    navigate("/");
  };

  return (
    <div className="auth-page">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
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
        <button type="submit">{language === "id" ? "Masuk" : "Login"}</button>
        <p>
          {language === "id" ? "Belum punya akun?" : "Don't have an account?"}{" "}
          <Link to="/register">
            {language === "id" ? "Daftar disini" : "Register here"}{" "}
          </Link>
        </p>
      </form>
    </div>
  );
}

export default LoginPage;
