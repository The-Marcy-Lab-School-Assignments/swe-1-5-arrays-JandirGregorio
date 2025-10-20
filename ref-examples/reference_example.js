// basic primitive vs reference
let NY1 = '40N,74W';
const home1 = NY1;
NY1 = '40.71N,73W';
console.log(NY1); // 40.71N,73W
console.log(home1); // 40N,74W
// They don't match because primitives pass values not references

const NY2 = [40, 74];
const home2 = NY2;
NY2[0] = 40.71;
console.log(NY2); // [40.71, 74]
console.log(home2); // [40.71, 74]
// They match because arrays pass references not values

// Here's a more complex example that's vaguely realistic
const redBullTimes = ['1:32', '1:43', '1:33'];
const ferrariTimes = ['2:22', '2:53', '2:43'];
const mercedesTimes = ['1:00', '1:01', '1:13'];

const allTimes = [redBullTimes, ferrariTimes, mercedesTimes];
console.log(ferrariTimes[0] === allTimes[1][0]);

// even though we didn't touch allTimes, it's still updated
ferrariTimes[0] = '1:35';
console.log(ferrariTimes[0] === allTimes[1][0]);
// the arrays are linked through references

// this is why when we want to truly empty an array, we can't reassign
let mclarenTimes = ['3:11', '3:12', '3:13'];
allTimes.push(mclarenTimes); // pushed to allTimes heap, so these values will have a reference pointing to allTimes' heap

console.log(mclarenTimes); // ['3:11', '3:12', '3:13']
console.log(allTimes[3]); // ['3:11', '3:12', '3:13']

// reassignment brakes the reference connection

mclarenTimes = []; //mclarenTimes is reassigned to a an empty array, therefore it points to a new reference in the heap
console.log(mclarenTimes); // []
console.log(allTimes[3]); // ['3:11', '3:12', '3:13']

// mutation does not
ferrariTimes.length = 0;
console.log(ferrariTimes); // []
console.log(allTimes[1]); // []


/*
A question to grapple with is this:

const arr1 = [1, 2, 3, 4];
const arr2 = [5, 6, 7, 8];
const bigArr1 = [arr1, arr2];
const bigArr2 = [...bigArr1];
arr1.push("oh dear");

console.log(bigArr1);
console.log(bigArr2);
What does that log and why? We've talked about copying arrays, but called them "shallow" copies. Why? 

I think it will log:
[[1, 2, 3, 4, "oh dear"], [5, 6, 7, 8]]
[[1, 2, 3, 4, "oh dear"], [5, 6, 7, 8]]


A **shallow copy** is created by using the spread operator.
This means that bigArr2 holds the same refence to arr1 and arr2, the same as bigArr1.
This is why when we push "oh dear", into arr1, it affects both bigArr1 and bigArr2.
 */