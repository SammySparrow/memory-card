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
