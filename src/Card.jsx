import { useEffect, useState } from "react";
import { fetchPokemon } from "./LogicAndFetch";

export default function Card({ id, onClick }) {
  const [currentPokemon, setCurrentPokemon] = useState(null);

  useEffect(() => {
    let ignore = false;
    fetchPokemon(id).then((result) => {
      if (!ignore) setCurrentPokemon(result);
    });
    return () => {
      ignore = true;
    };
  }, [id]);

  return (
    currentPokemon && (
      <div className={currentPokemon.type} onClick={() => onClick(id)}>
        <img src={currentPokemon.sprite} alt={currentPokemon.name} />
        <span>
          {currentPokemon.name.substring(0, 1).toUpperCase() +
            currentPokemon.name.substring(1)}
        </span>
      </div>
    )
  );
}
