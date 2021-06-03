/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

function shuffleArray(array: Array<any>) {
  const newArray = [...array]
  let currentIndex = newArray.length,
    temporaryValue: number,
    randomIndex: number;

  while (0 !== currentIndex) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex -= 1;

    temporaryValue = newArray[currentIndex];
    newArray[currentIndex] = newArray[randomIndex];
    newArray[randomIndex] = temporaryValue;
  }

  return newArray;
}

export default shuffleArray
