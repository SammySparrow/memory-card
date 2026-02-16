import { useState } from "react";
import { newCardIds, shuffle } from "./LogicAndFetch";
import Card from "./Card";
import "./App.css";

function App() {
  const [currentScore, setCurrentScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const cardCount = 12;
  const [gameArray, setGameArray] = useState(newCardIds(cardCount));
  const [choicesMade, setChoicesMade] = useState([]);

  function init() {
    setCurrentScore(0);
    setChoicesMade([]);
    setGameArray(newCardIds(cardCount));
  }

  function shuffleCards() {
    const newArray = shuffle(gameArray);
    setGameArray(newArray);
  }

  function handleChoice(id) {
    if (choicesMade.includes(id)) init();
    else if (currentScore + 1 === cardCount) {
      setCurrentScore(currentScore + 1);
      if (currentScore === bestScore) setBestScore(currentScore + 1);
      init();
    } else {
      setCurrentScore(currentScore + 1);
      if (currentScore === bestScore) setBestScore(currentScore + 1);
      setChoicesMade([...choicesMade, id]);
      shuffleCards();
    }
  }

  return (
    <main>
      <div className="score">
        <span>Current Score: {currentScore}</span>
        <span>Best Score: {bestScore}</span>
      </div>
      <div className="cards">
        {gameArray.map((cardId) => (
          <Card key={cardId} id={cardId} onClick={handleChoice} />
        ))}
      </div>
    </main>
  );
}

export default App;
