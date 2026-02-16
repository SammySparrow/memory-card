import { useState } from "react";
import { newCardIds, shuffle } from "./LogicAndFetch";
import Card from "./Card";
import "./App.css";

function App() {
  const [currentScore, setCurrentScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [gameArray, setGameArray] = useState(newCardIds());
  const [choicesMade, setChoicesMade] = useState([]);

  function init() {
    setCurrentScore(0);
    setChoicesMade([]);
    setGameArray(newCardIds);
  }

  function shuffleCards() {
    const newArray = shuffle(gameArray);
    setGameArray(newArray);
  }

  function handleChoice(id) {
    if (choicesMade.includes(id)) init();
    else {
      setCurrentScore(currentScore + 1);
      if (currentScore > bestScore) setBestScore(currentScore);
      shuffleCards();
    }
  }
}

export default App;
