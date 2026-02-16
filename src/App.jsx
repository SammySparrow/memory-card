import { useState } from "react";
import { newCardIds } from "./LogicAndFetch";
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
}

export default App;
