function newCardIds(targetLength = 12, maxCount = 493) {
  const newArray = [];
  for (let i = 0; i < targetLength; i++) {
    let idGen = Math.ceil(Math.random() * maxCount);
    while (newArray.includes(idGen)) {
      idGen = Math.ceil(Math.random() * maxCount);
    }
    newArray.push(idGen);
  }
  return newArray;
}

function shuffle(arr) {
  const newArray = [];
  for (let i = 0; i < arr.length; i++) {
    let indexGen = Math.floor(Math.random() * arr.length);
    while (newArray.includes(arr[indexGen])) {
      indexGen = Math.floor(Math.random() * arr.length);
    }
    newArray.push(arr[indexGen]);
  }
  return newArray;
}

async function fetchPokemon(id) {
  const response = await fetch("https://pokeapi.co/api/v2/pokemon/" + id);
  const dataSet = await response.json();
  if (Math.ceil(Math.random() * 4096) === 1)
    return {
      id: id,
      name: dataSet.name,
      sprite: dataSet.sprites.front_shiny,
      type: dataSet.types[0].type.name,
    };
  return {
    id: id,
    name: dataSet.name,
    sprite: dataSet.sprites.front_default,
    type: dataSet.types[0].type.name,
  };
}

export { newCardIds, shuffle, fetchPokemon };
