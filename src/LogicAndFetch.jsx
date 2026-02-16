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
