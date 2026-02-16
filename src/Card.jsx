import { useEffect, useState } from "react";
import { fetchPokemon } from "./LogicAndFetch";

export default function Card({ id, onClick }) {
  const [currentPokemon, setCurrentPokemon] = useState(null);

  useEffect(() => {
    let ignore = false;
    console.log("check");
    fetchPokemon(id).then((result) => {
      if (!ignore) setCurrentPokemon(result);
    });
    return () => {
      ignore = true;
    };
  }, [id]);

  return (
    currentPokemon && (
      <div onClick={onClick}>
        <img src={currentPokemon.sprite} alt={currentPokemon.name} />
        <span>{currentPokemon.name}</span>
      </div>
    )
  );
}
