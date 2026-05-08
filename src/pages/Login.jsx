import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebaseConfig";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const login = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("✦ Login successful! ✦");
      navigate("/");
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="pixel-border">
          <h1 className="pixel-title">✦ LOGIN ✦</h1>
          {error && <p className="error">{error}</p>}
          <input
            type="email"
            placeholder="📧 EMAIL"
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="🔒 PASSWORD"
            onChange={(e) => setPassword(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && login()}
          />
          <button onClick={login} className="pixel-btn primary" style={{width: "100%", marginTop: "10px"}}>
            ⚔ LOGIN ⚔
          </button>
          <p style={{textAlign: "center", marginTop: "20px"}}>
            ✦ No account? <a href="/register" style={{color: "#4a90d9", textDecoration: "none"}}>REGISTER HERE</a> ✦
          </p>
        </div>
      </div>
    </>
  );
}

export default Login;