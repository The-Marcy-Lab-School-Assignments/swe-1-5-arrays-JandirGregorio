/** 
 * Adds element to front or back of array
 * @param {array} arr - array of elements
 * @param {*} value - any type
 * @param {boolean} isFront - true if add to front of arr, false to add at the back or arr
 *  */
const addToFrontOrBack = (arr, value, isFront) => {
  if(isFront){
    arr.unshift(value);
  }
  else{
    arr.push(value);
  }
};

/**
 * Takes a string and reverses it
 * @param {string} str - string to be reversed
 * @returns {string} the reversed string
 */
const reverseString = (str) => {
  let newStr = '';
  for(let i = str.length - 1; i >=0; i--){
    newStr += str[i];
  }
  return newStr;
};

/**
 * Creates an array of any given value
 * @param {*} value - value to fill the array with
 * @param {number} numOfValue - length of new array
 * @returns {array} new array full of given value
 */
const newArrayFullOf = (value, numOfValue) => {
  const newArr = new Array(numOfValue);
  const fillArr = newArr.fill(value);
  return fillArr;
};
/**
 * Inserts element in the middle of an array
 * @param {array} arr - given array to insert the element to
 * @param {*} value - value to insert
 */
const insertIntoMiddle = (arr, value) => {
  const middleIndex = Math.floor(arr.length/2); // convert it to an integer with Math.floor()
  // splice(whereToAdd, qtyToDelete, value) qtyToDelete is zero as we're only inserting an element and not removing it
  arr.splice(middleIndex, 0, value);
};

/**
 * Deletes element from middle of array
 * @param {array} arr - given array to delete element from
 */
const deleteFromMiddle = (arr) => {
  const middleIndex = Math.floor(arr.length/2);
  // splice(whereToDelete, qtyToDelete)
  arr.splice(middleIndex, 1);
};

/**
 * Determines if a given value exists a certain array index
 * @param {array} arr 
 * @param {*} value - primitive value
 * @param {number} index - index to check from array
 * @returns {boolean} whether the value exists at the index or not
 */
const isRightIndex = (arr, value, index) => {
  const hasValue = arr[index] === value ? true : false; // if the value exists in the array, return true, false otherwise
  return hasValue;
};

/**
 * Rounds down numbers from an array
 * @param {array} arr - array of numbers
 * @returns {array} All the numbers rounded down
 */
const roundAllNumsDown = (arr) => {
  const newArr = [...arr];
  for(let i = 0; i < arr.length; i++){
    newArr[i] = Math.floor(arr[i]);
  }
  return newArr;
};

/**
 * Gets y coordinates from a 2D array
 * @param {number[][]} arrOfCords - array or coordinates
 * @returns {array} all the y coordinates from arrOfCords
 */
const getAllYCoordinates = (arrOfCords) => {
  /*
  If we put indexes around the matrix:
                0  1
             0 [1, 2]
             1 [3, 4]
             2 [5, 6]


               0  1  2
            0 [1, 2, 3]
            1 [4, 5, 6]
            2 [7, 8, 9]
  
  We notice that column (y = 1) is the only that's consistent
  Therefore, to access that coordinate, we can use [x][1]. x is the changing variable 
   */
  const newArr = [];
  for(let x = 0; x < arrOfCords.length; x++){ //[1, 2, 3]
    newArr[x] = arrOfCords[x][1];
  }
  return newArr;
};

module.exports = {
  addToFrontOrBack,
  reverseString,
  newArrayFullOf,
  insertIntoMiddle,
  deleteFromMiddle,
  isRightIndex,
  roundAllNumsDown,
  getAllYCoordinates,
};
