//Given a string s consisting of words and spaces, return the length of the last word in the string. 
//Example 1: 
//Input: s = "Hello World" 
//Output: 5 

let input = "Hello World"   //Input string
let input2 = input.split(' ');  //Coverting string to an array with split method, we use space in between
console.log(input2);     //Printing the array
let input3 = (input2.slice(1,2));  // Extracting the second index value in an array with slice method
console.log(input3);   //Printing it
let input4 = input3.toString(); // converting the array back to string
console.log(input4); //printing the string value
console.log(input4.length); //printing the lenght of the string

//Example 2:
//Input: s = "   fly me   to   the moon  " 
//Output: 4 

let input5 =  "   fly me   to   the moon  "  //Input string
let input9 = input5.trim();
let input6 = input9.split(' '); //Converting string into array
console.log(input6);
let input7 = input6.slice(8,9); //Extracting the value of moon, so 11 is the start index and 12 is the one which has to be excluded
console.log(input7);
let input8 = input7.toString(); //converting array to string
console.log(input8);
console.log(input8.length); //length of the string


//Write a function to check if two strings are anagrams. 

let anagram1 = "listen silent"
let anagram3 = anagram1.toLowerCase();
console.log(anagram3);
let anagram2 = anagram3.replaceAll(" ","");
console.log(anagram2);
let string1 = anagram2.slice(0,6);
let string2 = anagram2.slice(6,12);
let a = string1.split('').sort().join('');
let b = string2.split('').sort().join('');

if (a===b)
{
    console.log("IsAnagram : True");
}

else
{
    console.log("IsAnagram : False")
}


let anagram11 = "hello WORLD"
let anagram33 = anagram11.toLowerCase();
console.log(anagram33);
let anagram22= anagram33.replaceAll(" ","");
console.log(anagram22);
let string11 = anagram22.slice(0,6);
let string22 = anagram22.slice(6,12);
let a1 = string11.split('').sort().join('');
let b1 = string22.split('').sort().join('');

if (a1===b1)
{
    console.log("IsAnagram : True");
}

else
{
    console.log("IsAnagram : False")
}
