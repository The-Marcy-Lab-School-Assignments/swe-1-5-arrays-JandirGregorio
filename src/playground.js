 const { clearArr, getFirstItem } = require('./debug');
 const {
   addToFrontOrBack,
   reverseString,
   newArrayFullOf,
   insertIntoMiddle,
   deleteFromMiddle,
   isRightIndex,
   roundAllNumsDown,
   getAllYCoordinates,
 } = require('./from-scratch');
 const { uppercaseAll, destructureCoordinates } = require('./modify');
 console.log(uppercaseAll("hello", "world"));
 console.log(destructureCoordinates([1,4]));

 const arr = ["a","b","c"];
 addToFrontOrBack(arr, "added", true);
 console.log(arr);

console.log(reverseString("racecar."));

console.log(newArrayFullOf(6, 9));

insertIntoMiddle(arr, "middle");
 console.log(arr);

 deleteFromMiddle(arr);
 console.log(arr);

console.log(isRightIndex(arr, "a", 2));

const numArr = [1.4, 2.5, 3.0,5.6];

console.log(roundAllNumsDown(numArr));

const yCoor1 = getAllYCoordinates([
  [1, 2],
  [3, 4],
  [5, 6],
]); 
const yCoor2 = getAllYCoordinates([
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
]);

console.log(yCoor1);
console.log(yCoor2);


console.log(getFirstItem(arr));

clearArr(arr);
console.log(arr);