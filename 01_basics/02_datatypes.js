"use strict" //  treat all js code as newer version

// alert("hello satish"); // we are using node js not broweser

// console.log(3+5)
// console.log("satish")

let name = "satish"
let age = 21
let isloggedin = false
let state ;
// number => 2 to power 53
// bigint
// string => ""
// boolean => true/false
// null => standalone value
// undefined => 
// symbol => unique

// console.log(typeof null); //object
// console.log(typeof undefined);//undefind

// @@@@@@@@@@@@@@@@@@@@ DataType Summary @@@@@@@@@@@@@@@@@@@@@@@@@@
// Primitive data types: 7  =>
//                        number, string, boolean, null, undefind, symbol, bigint
const score = 100;
const score_value  = 100.4;
const isLoggedIn = false
const outsideTemp = null;
let userEmail; // undefind
const id = Symbol("12345");
const anotherId = Symbol(123)

//console.log(id === anotherId); // false
const bigNumber = 1234567890123456789012345678901234567890n;
//console.log(bigNumber);

// (Reference) Non-primitive data types: (3) => 
//                                           Object, Array, Function

let myObj = {
    name : "satish",
    age : 21,
    isLoggedIn : false
}
const heroes = ["shaktiman", "naagraj", "doga"];
const myFunction = function (){

    console.log("Hello world");

}


// console .log (typeof bigNumber) //bigint 
// console .log (typeof myFunction) // function
//console .log (typeof heroes)// object
//console .log (typeof myObj) // object

// !!!!!!!!!!!!!!!!!!!!!!!!!! Memory in JAVASCRIPT!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

// stack (premitive)
//  and heap(non premitive) 

let myName = "satish"; // stored in stack
let anotherName ="Sattu"; 
anotherName = "sat";
// console.log(myName);
// console.log(anotherName);

let userOne ={
    email : "user@google.com", // stored in heap
    upi:"user@ypl"
}
let userTwo= userOne;
userTwo.email = " sattu@google.com"

console.log(userOne.email);
console.log(userTwo.email);   


