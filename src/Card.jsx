import { useState } from "react";
import { fetchPokemon } from "./LogicAndFetch";

export default function Card({ id, onClick }) {
  const [currentPokemon, setCurrentPokemon] = useState(null);

  return (
    currentPokemon && (
      <div>
        <img src={currentPokemon.sprite} alt={currentPokemon.name} />
        <span>{currentPokemon.name}ALOO</span>
      </div>
    )
  );
}
