import { useState } from "react";
import { fetchPokemon } from "./LogicAndFetch";

export default function Card({ id, onClick }) {
  const [currentPokemon, setCurrentPokemon] = useState(null);
}
