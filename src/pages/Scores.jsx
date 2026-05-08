import { useEffect, useState } from "react";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";
import Navbar from "../components/Navbar";

function Scores() {
  const [scores, setScores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchScores();
  }, []);

  const fetchScores = async () => {
    setLoading(true);
    setError(null);
    try {
      console.log("Fetching scores from Firestore...");
      
      // Try without ordering first to see if any data exists
      const scoresRef = collection(db, "scores");
      const querySnapshot = await getDocs(scoresRef);
      
      console.log("Number of documents found:", querySnapshot.size);
      
      if (querySnapshot.size === 0) {
        console.log("No scores found in database");
        setScores([]);
        setLoading(false);
        return;
      }
      
      // Now fetch with ordering
      const q = query(collection(db, "scores"), orderBy("score", "desc"));
      const orderedSnapshot = await getDocs(q);
      
      const data = orderedSnapshot.docs.map((doc, index) => {
        const docData = doc.data();
        console.log(`Score ${index + 1}:`, docData);
        return {
          ...docData,
          id: doc.id,
          rank: index + 1
        };
      });
      
      setScores(data);
    } catch (error) {
      console.error("Error fetching scores:", error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="pixel-border">
          <h1 className="pixel-title">✦ LEADERBOARD ✦</h1>
          
          {error && (
            <p style={{textAlign: "center", color: "#ff6b6b"}}>
              ✦ Error: {error} ✦
            </p>
          )}
          
          {loading ? (
            <p style={{textAlign: "center"}}>✦ Loading champions... ✦</p>
          ) : scores.length === 0 ? (
            <div style={{textAlign: "center"}}>
              <p>✦ No scores yet. Be the first! ✦</p>
              <p style={{marginTop: "10px", fontSize: "12px"}}>
                Play the game and save your score to appear here!
              </p>
            </div>
          ) : (
            <table className="leaderboard">
              <thead>
                <tr>
                  <th>#</th>
                  <th>✦ PLAYER ✦</th>
                  <th>✦ SCORE ✦</th>
                  <th>✦ DATE ✦</th>
                  <th>✦ WORD ✦</th>
                </tr>
              </thead>
              <tbody>
                {scores.map((score) => (
                  <tr key={score.id}>
                    <td>{score.rank}</td>
                    <td>{score.userEmail || "Unknown"}</td>
                    <td>{score.score || 0} pts</td>
                    <td>{score.date?.toDate ? score.date.toDate().toLocaleDateString() : "Unknown"}</td>
                    <td>{score.word || "?"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          
          <div style={{textAlign: "center", marginTop: "20px"}}>
            <button onClick={fetchScores} className="pixel-btn">
              🔄 REFRESH
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Scores;