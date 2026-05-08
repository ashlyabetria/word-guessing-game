import { auth } from "../firebase/firebaseConfig";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";

function Profile() {
  const navigate = useNavigate();
  const [userScores, setUserScores] = useState([]);
  const [totalScore, setTotalScore] = useState(0);

  useEffect(() => {
    if (!auth.currentUser) {
      navigate("/login");
    } else {
      fetchUserScores();
    }
  }, []);

  const fetchUserScores = async () => {
    const q = query(collection(db, "scores"), where("userEmail", "==", auth.currentUser.email));
    const querySnapshot = await getDocs(q);
    const scores = querySnapshot.docs.map(doc => doc.data().score);
    setUserScores(scores);
    const total = scores.reduce((sum, s) => sum + s, 0);
    setTotalScore(total);
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="pixel-border">
          <h1 className="pixel-title">✦ PLAYER PROFILE ✦</h1>
          <div className="profile-card">
            <p><strong>📧 EMAIL:</strong> {auth.currentUser?.email}</p>
            <p><strong>🔑 ID:</strong> {auth.currentUser?.uid.substring(0, 15)}...</p>
            <p><strong>🎮 GAMES PLAYED:</strong> {userScores.length}</p>
            <p><strong>🏆 TOTAL POINTS:</strong> {totalScore}</p>
            <p><strong>📅 JOINED:</strong> {auth.currentUser?.metadata.creationTime}</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Profile;