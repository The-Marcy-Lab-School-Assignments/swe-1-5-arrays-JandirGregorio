const uppercaseAll = (...theWords) => {
  /*
  if(theWords.length === 0){
    return [];
  }
  const capWords = theWords.join(" ").toUpperCase();
  const capArray = capWords.split(" ");
  return capArray;
  */
  const upperCaseWords = theWords.map((word) => word.toUpperCase());
  return upperCaseWords;
};

const destructureCoordinates = (coordinates) => {
  const [x, y] = coordinates;
  return `X is: ${x}, Y is: ${y}`; // no touching this line!
};

module.exports = {
  uppercaseAll,
  destructureCoordinates,
};
