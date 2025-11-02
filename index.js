// This program adds two numbers
// let a = 5;
// let b = 10;
// console.log(a + b);

//function with single parameter 

// function greet(name){
//        console.log('hello' , name)
// }

// greet('Mukut Mishra')

// to check a number is even or odd ???

// let isEvenNumber=78
// let result=(isEvenNumber % 2 === 0 ) ? "even" : "odd";
// console.log(result);

// to check a number is in between 50 to 100 ???

// let betweenNumber=7
// let result=(betweenNumber>=50 && betweenNumber<=100) ? "in  between" : "out of range";
// console.log(result);

// to check the eligibility of voter ???

// let age = 19
// let result = (age>=18)  ? "congrats you write to vote" : "bad luck you are under age" ;
// console.log(result);


// print all number from 1 to 20 ???

// for (i = 1 ; i <=20 ; i++)
//        console.log(i);

// print only even number from 1 to 50 ???

// for (i = 0 ; i <= 50 ; i++){
//        if (i % 2 === 0){
//               console.log(i)
//        }
// }


// write a programme to find out the sum of number 1 to 100 ???


// let s=0;
// for(j=1 ; j<=100 ; j++){
//        s+=j;
// }
// console.log(s);


// write a programme of multiplication of 7 ???


// for (i=1 ; i<=10 ; i++){
//        m=7*i;
//        console.log(m);       
// }


// traffic light system

// let light = "red"

// if(light === "red"){
//        console.log("Please Stop");
// }else if(light === "yellow") {
//        console.log("Start To Go");
// }else if(light === "green"){
//        console.log("Go");
// }else {
//        console.log("Invalid Color");
// }


// ATM Machine Simulation


// let balance = 5000;
// let withdrawal = 2000;

// if(withdrawal <= balance){
//        balance -= withdrawal;
//        console.log("transaction successful . New balance is = " , balance); 
// }else {
//        console.log("Insufficient Balance");
// }


// Password Checker 


// let password = "admin127";

// if(password.length >= 8){
//        console.log("Password Accepted");
// }else {
//        console.log("Please re-entered 8-digit mix-character-strong password");
// }


// Guess the Secrete 


// let Secrete = "Manali Trip";
// let Guess = "Manali Trip";
// if(Guess === Secrete){
//        console.log("congrats Guess Correctly");
// }else {
//        console.log("Not At All ... Think more ");
// }


// adding two number through function

// function add(a, b){
//        console.log(a + b);
       
//  } add(5 , 10);

// adding two number through function expression (defining variables)

// let sum = function add(a, b){
//        console.log(a + b);
//  } 
//  sum(5 , 10);

// function in function

// function x(callback){
//     console.log("hello");
//     callback();
// }
// function y(){
//     console.log("Mukut Mishra");
// }
// x(y);

//  function with single parameter

// function greet(name){
//     console.log('hello' , name);
// }
// greet(); // hello undefined
// greet('Mukut Mishra'); // hello Mukut Mishra
// greet('Ankit Mishra'); // hello Ankit Mishra


// function with default parameter

// function greet(name = 'Guest'){
//     console.log('hello' , name);
// }
// greet(); // hello Guest
// greet('Mukut Mishra'); // hello Mukut Mishra
// greet('Ankit Mishra'); // hello Ankit Mishra

//  function with multiple parameter

// function calculateSum(a, b, c){
//     return a + b + c;
// }
// console.log(calculateSum(5, 10, 15)); // 30
// console.log(calculateSum(1, 2, 3)); // 6

// Pass different data type as an argument

// const nums = [1, 2, 3, 4, 5];

// function printArrayElements(arr){
//     console.log(arr);
// }
// printArrayElements(nums); // [1, 2, 3, 4, 5]

// const nums = [1, 2, 3, 4, 5];

// function printArrayElements(arr){
//     console.log(arr);
//     for(let i = 0; i < arr.length; i++){
//         console.log(arr[i]);
//     }
// }
// printArrayElements(nums); // [1, 2, 3, 4, 5]

// function greeting(name , city){
//     console.log("Hello " + name + " from " + city);
// }
// greeting("Mukut" , "Lucknow");
// greeting("Ankit" , "Kanpur");
// greeting("Ravi" , "Delhi");

// function greeting({name , city}){
//     console.log(`Hello ${name} from ${city}`);
// }
// greeting({name: "Mukut" , city: "Lucknow"});
// greeting({name: "Ankit" , city: "Kanpur"});
// greeting({city: "Delhi" , name: "Ravi"}); // order doesn't matter in object


//  Array 
// create an array of five numbers and print the sum of array??

// let arr = [1,2,3,4,5];
// let sum = arr.reduce(function(acc , curr){
//     return acc + curr ;
// } , 0);
// // return sum ; 
// console.log(sum);

// or or or or or or through arrow function... Short way of writing a function....

// let arr = [1,2,3,4,5];
// let sum = arr.reduce((acc , curr) => acc + curr , 0);
// console.log(sum);

// Reverse an array with using .reverse() ??

// ## using reverse() methods 
// let nums = [1,2,3,4];
// let reverseArray = nums.reverse();
// console.log(reverseArray);

// max number is array ??

// let nums = [1,2,3,4];
// let largestNumber = Math.max(...nums);
// console.log(largestNumber);


