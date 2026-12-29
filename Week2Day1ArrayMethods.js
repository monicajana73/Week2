// Use push() to add elements into an array
let Array1 = ["abc",123,"moon","stars","000"]
console.log("Added element:", Array1.push("sun",999));
console.log(Array1);

// Use pop() to remove the last element
console.log("Removed element:", Array1.pop());
console.log(Array1);

//Use shift() to remove the first element
console.log("Removed first element:", Array1.shift());
console.log(Array1);

// Use unshift() to add an element at the beginning
console.log("Add 1 or more elements at the start:", Array1.unshift("Monday","Tuesday"));
console.log(Array1);

//Use includes() to check whether an element exists
 console.log("Check whether abc exists or not:", Array1.includes("abc"));
 console.log(Array1);

 //Use includes() to check whether an element exists or not
 console.log("Check whether 123 exists or not:", Array1.includes(123));
 console.log(Array1);

 // Use indexOf() to find the position of an element
console.log("Index of to find the position of an element", Array1.indexOf("Monday"));
console.log(Array1);

// Use join() to convert array into string
console.log(Array1.join());
console.log(Array1);

// Use reverse() to reverse the array
console.log("Reverse of an array:", Array1.reverse());

//Use sort() to sort the array
console.log("Sorting of an array:", Array1.sort());
