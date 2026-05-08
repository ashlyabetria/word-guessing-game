import Navbar from "../components/Navbar";

function Home() {
  return (
    <>
      <Navbar />
      <div className="container">
        <div className="pixel-border">
          <h1 className="pixel-title">⚔ WORD CRAFTER ⚔</h1>
          <p style={{textAlign: "center", fontSize: "16px", marginBottom: "20px"}}>
            ✦ Guess the hidden word. Earn points. Climb the ranks. ✦
          </p>
          <p><strong>📜 HOW TO PLAY:</strong></p>
          <ul style={{marginLeft: "30px", marginTop: "10px", lineHeight: "1.8"}}>
            <li>✦ A random <strong>CATEGORY</strong> will be chosen (Movies, Games, Animals, etc.)</li>
            <li>✦ Read the <strong>CLUE</strong> to guess the word</li>
            <li>✦ Type your answer and press SUBMIT</li>
            <li>✦ <strong>+20 points</strong> for each correct guess!</li>
            <li>✦ You have <strong>5 attempts</strong> per word</li>
            <li>✦ Use 🔍 REVEAL LETTER if you're stuck</li>
            <li>✦ Scores are saved to the <strong>LEADERBOARD</strong></li>
          </ul>
          <div style={{textAlign: "center", marginTop: "30px"}}>
            <a href="/play" className="pixel-btn" style={{textDecoration: "none", display: "inline-block"}}>
              ⚔ START GAMING ⚔
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;