import { useState, useEffect } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/firebaseConfig";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

function Settings() {
  const [darkMode, setDarkMode] = useState(false);
  const [sound, setSound] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const savedDarkMode = localStorage.getItem("darkMode") === "true";
    const savedSound = localStorage.getItem("sound") !== "false";
    setDarkMode(savedDarkMode);
    setSound(savedSound);
    if (savedDarkMode) {
      document.body.classList.add("dark-mode");
    }
  }, []);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem("darkMode", newMode);
    if (newMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  };

  const toggleSound = () => {
    const newSound = !sound;
    setSound(newSound);
    localStorage.setItem("sound", newSound);
  };

  const logout = async () => {
    await signOut(auth);
    alert("Logged out successfully!");
    navigate("/login");
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <h1>⚙️ Settings</h1>
        <div className="settings-card">
          <label className="setting-item">
            <span>🌙 Dark Mode</span>
            <input type="checkbox" checked={darkMode} onChange={toggleDarkMode} />
          </label>
          
          <label className="setting-item">
            <span>🔊 Sound Effects {sound ? "ON" : "OFF"}</span>
            <input type="checkbox" checked={sound} onChange={toggleSound} />
          </label>
          
          <button onClick={logout} className="logout-btn">🚪 Logout</button>
        </div>
      </div>
    </>
  );
}

export default Settings;