import { useState, useEffect } from "react";
import { collection, addDoc } from "firebase/firestore";
import { auth, db } from "../firebase/firebaseConfig";
import Navbar from "../components/Navbar";

function Play() {
  // Word categories with words and clues (General topics, not IT-related)
  const categories = [
    {
      name: "🎮 VIDEO GAMES",
      words: [
        { word: "mario", clue: "Plumber who jumps on mushrooms and saves a princess" },
        { word: "pikachu", clue: "Yellow electric mouse from Pokemon" },
        { word: "zelda", clue: "Princess that Link always rescues" },
        { word: "sonic", clue: "Blue hedgehog who runs super fast" },
        { word: "minecraft", clue: "Block-building game with Creepers and diamonds" },
        { word: "pacman", clue: "Yellow circle who eats dots and avoids ghosts" }
      ]
    },
    {
      name: "🎬 MOVIES",
      words: [
        { word: "titanic", clue: "Ship that sank after hitting an iceberg" },
        { word: "avatar", clue: "Blue people living on Pandora" },
        { word: "frozen", clue: "Elsa sings 'Let It Go'" },
        { word: "inception", clue: "Dream within a dream movie" },
        { word: "jaws", clue: "Giant shark terrorizes a beach town" }
      ]
    },
    {
      name: "🎤 SINGERS",
      words: [
        { word: "taylor", clue: "Sings 'Shake It Off' and 'Love Story'" },
        { word: "beyonce", clue: "Queen Bey, sings 'Single Ladies'" },
        { word: "adele", clue: "British singer of 'Hello' and 'Someone Like You'" },
        { word: "bruno", clue: "Sings 'Uptown Funk' and 'Grenade'" },
        { word: "ariana", clue: "Singer of 'Thank U, Next' and '7 Rings'" }
      ]
    },
    {
      name: "📚 BOOKS",
      words: [
        { word: "harry", clue: "Boy wizard with a lightning scar" },
        { word: "katniss", clue: "Girl on fire, volunteers as tribute" },
        { word: "hobbit", clue: "Small creature who loves riddles and adventure" },
        { word: "sherlock", clue: "Famous detective who plays violin" }
      ]
    },
    {
      name: "🐾 ANIMALS",
      words: [
        { word: "giraffe", clue: "Tallest land animal with a long neck" },
        { word: "kangaroo", clue: "Australian animal that jumps and has a pouch" },
        { word: "penguin", clue: "Bird that swims but cannot fly" },
        { word: "octopus", clue: "Sea creature with 8 arms" }
      ]
    }
  ];

  const [currentCategory, setCurrentCategory] = useState(null);
  const [currentWordObj, setCurrentWordObj] = useState(null);
  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState("");
  const [score, setScore] = useState(0);
  const [showClue, setShowClue] = useState(false);
  const [revealedLetters, setRevealedLetters] = useState([]);
  const [attemptsLeft, setAttemptsLeft] = useState(5);
  const [gameActive, setGameActive] = useState(true);
  const [saveError, setSaveError] = useState(null);

  useEffect(() => {
    selectRandomCategory();
  }, []);

  const selectRandomCategory = () => {
    const randomCatIndex = Math.floor(Math.random() * categories.length);
    const category = categories[randomCatIndex];
    setCurrentCategory(category);
    
    const randomWordObj = category.words[Math.floor(Math.random() * category.words.length)];
    setCurrentWordObj(randomWordObj);
    setRevealedLetters([]);
    setShowClue(false);
    setGuess("");
    setMessage("");
    setGameActive(true);
    setAttemptsLeft(5);
    setSaveError(null);
  };

  const showHint = () => {
    if (currentWordObj && revealedLetters.length < currentWordObj.word.length && gameActive) {
      const nextLetter = currentWordObj.word[revealedLetters.length];
      setRevealedLetters([...revealedLetters, nextLetter]);
    }
  };

  const saveScoreToFirestore = async (newScore) => {
    if (!auth.currentUser) {
      console.log("User not logged in - score not saved");
      setSaveError("Login to save scores to leaderboard!");
      return false;
    }

    try {
      const scoreData = {
        userEmail: auth.currentUser.email,
        userId: auth.currentUser.uid,
        score: newScore,
        date: new Date(),
        word: currentWordObj.word,
        category: currentCategory.name,
        timestamp: Date.now()
      };
      
      console.log("Saving score:", scoreData);
      await addDoc(collection(db, "scores"), scoreData);
      console.log("Score saved successfully!");
      setSaveError(null);
      return true;
    } catch (error) {
      console.error("Error saving score:", error);
      setSaveError("Failed to save score: " + error.message);
      return false;
    }
  };

  const checkGuess = async () => {
    if (!gameActive) return;

    if (guess.toLowerCase().trim() === currentWordObj.word) {
      const pointsEarned = 20;
      const newScore = score + pointsEarned;
      setScore(newScore);
      setMessage(`✦ CORRECT! +${pointsEarned} points! ✦`);
      setGameActive(false);

      // Save score to Firestore
      await saveScoreToFirestore(newScore);
      
      setTimeout(() => {
        selectRandomCategory();
      }, 1500);
    } else {
      const newAttempts = attemptsLeft - 1;
      setAttemptsLeft(newAttempts);
      
      if (newAttempts <= 0) {
        setMessage(`✦ GAME OVER! The word was "${currentWordObj.word}". ✦`);
        setGameActive(false);
        
        setTimeout(() => {
          selectRandomCategory();
        }, 2000);
      } else {
        setMessage(`✦ Wrong guess! ${newAttempts} attempts left. ✦`);
      }
      setGuess("");
    }
  };

  const getWordDisplay = () => {
    if (!currentWordObj) return "???";
    const word = currentWordObj.word;
    let display = "";
    for (let i = 0; i < word.length; i++) {
      if (revealedLetters.includes(word[i])) {
        display += word[i] + " ";
      } else {
        display += "_ ";
      }
    }
    return display.trim();
  };

  return (
    <>
      <Navbar />
      <div className="container play-container">
        <div className="pixel-border">
          <h1 className="pixel-title">⚔ WORD CRAFTER ⚔</h1>
          
          {/* Category Badge */}
          {currentCategory && (
            <div className="category-badge">
              <span className="category-icon">📦</span>
              <span>{currentCategory.name}</span>
            </div>
          )}
          
          <div className="game-area">
            <div className="score-panel">
              <span className="pixel-icon">🏆</span>
              <span className="score-label">SCORE</span>
              <span className="score-value">{score}</span>
            </div>
            
            <div className="attempts-panel">
              {[...Array(attemptsLeft)].map((_, i) => (
                <span key={i} className="heart-pixel">❤</span>
              ))}
              {[...Array(5 - attemptsLeft)].map((_, i) => (
                <span key={i} className="heart-pixel-empty">🖤</span>
              ))}
            </div>
            
            {/* Login Warning */}
            {!auth.currentUser && (
              <div style={{background: "#ffb347", padding: "10px", marginBottom: "15px", border: "3px solid #2a2a2a"}}>
                <p style={{color: "#2a2a2a", margin: 0}}>⚠️ Login to save your scores to the leaderboard! ⚠️</p>
              </div>
            )}
            
            {/* Save Error Message */}
            {saveError && (
              <div style={{background: "#ff6b6b", padding: "10px", marginBottom: "15px", border: "3px solid #2a2a2a"}}>
                <p style={{color: "#fff", margin: 0}}>{saveError}</p>
              </div>
            )}
            
            {currentWordObj && (
              <>
                <div className="word-display">
                  {getWordDisplay()}
                </div>
                
                <div className="clue-area">
                  <button 
                    className="clue-btn pixel-btn"
                    onClick={() => setShowClue(!showClue)}
                  >
                    {showClue ? "▼ HIDE CLUE" : "▶ SHOW CLUE"}
                  </button>
                  {showClue && (
                    <div className="clue-text">
                      <span className="pixel-icon">📜</span> {currentWordObj.clue}
                    </div>
                  )}
                </div>
                
                <div className="input-area">
                  <input
                    type="text"
                    value={guess}
                    placeholder="➤ TYPE YOUR GUESS..."
                    onChange={(e) => setGuess(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && checkGuess()}
                    className="pixel-input"
                    disabled={!gameActive}
                  />
                  <div className="button-group">
                    <button onClick={checkGuess} className="pixel-btn primary" disabled={!gameActive}>
                      ⚔ SUBMIT
                    </button>
                    <button 
                      onClick={showHint} 
                      className="pixel-btn hint" 
                      disabled={!gameActive || (currentWordObj && revealedLetters.length === currentWordObj.word.length)}
                    >
                      🔍 REVEAL LETTER
                    </button>
                    <button 
                      onClick={selectRandomCategory} 
                      className="pixel-btn skip"
                    >
                      🔄 SKIP WORD
                    </button>
                  </div>
                </div>
                
                <div className="message-area">
                  {message && <p className="game-message">{message}</p>}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Play;