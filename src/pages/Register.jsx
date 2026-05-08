import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebaseConfig";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const register = async () => {
    if (password !== confirmPassword) {
      setError("✦ Passwords do not match! ✦");
      return;
    }
    
    if (password.length < 6) {
      setError("✦ Password must be at least 6 characters! ✦");
      return;
    }

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("✦ Account created successfully! ✦");
      navigate("/login");
    } catch (error) {
      if (error.code === "auth/email-already-in-use") {
        setError("✦ This email is already registered! ✦");
      } else {
        setError(error.message);
      }
    }
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="pixel-border">
          <h1 className="pixel-title">✦ REGISTER ✦</h1>
          {error && <p className="error">{error}</p>}
          <input
            type="email"
            placeholder="📧 EMAIL"
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="🔒 PASSWORD (min. 6 chars)"
            onChange={(e) => setPassword(e.target.value)}
          />
          <input
            type="password"
            placeholder="🔒 CONFIRM PASSWORD"
            onChange={(e) => setConfirmPassword(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && register()}
          />
          <button onClick={register} className="pixel-btn primary" style={{width: "100%", marginTop: "10px"}}>
            ⚔ REGISTER ⚔
          </button>
          <p style={{textAlign: "center", marginTop: "20px"}}>
            ✦ Already have an account? <a href="/login" style={{color: "#4a90d9", textDecoration: "none"}}>LOGIN HERE</a> ✦
          </p>
        </div>
      </div>
    </>
  );
}

export default Register;