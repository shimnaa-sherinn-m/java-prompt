// arithametic oparetors

// addition
// console.log(5+3);
// substraction
//  console.log(5-3);
// multiplication
//  console.log(5*3);
// division
//  console.log(10/2);
//  modulus(remainder)
//  console.log(10%3);
// increment
//  let a = 5
//  console.log(a++);
//  console.log(a++);
//  console.log(a++);
// decrement
// let b = 10
// console.log(a--);
// console.log(a--);
// console.log(a--);


// 2.assignment operators

// assigns right operators
//let a = 10

// adds and assign

// console.log(a+=5);

// substract and assign
// console.log(a-=2);

// multiply and assign
// console.log(a*=10);

// division and assign
// console.log(a/=5);

// modulus and assign
// console.log(a%=3);




// 3.comparison operators


// equal to
// let a = 10
// let b = 10
// console.log(a == b);

// strict equal
// let a = 10
// let b = "10"
// console.log(a === b);

// not equal to
// let a = 20
// let b = 10
// console.log(a != b);

// strict not equal to
// let a = 10
// let b = '10'
// console.log(a !== b);

// greater than
// let a = 30
// let b = 20
// console.log(a > b);

// less than
// let a = 20
// let b = 30
// console.log(a < b);

// greater than or eaquel to
// let a = 30
// let b = 20
// console.log(a >= b);

// less than or eaquel to
// let a = 30
// let b = 40
// console.log(a <= b);



// conditional statement

// if else

// let a = 3
// if(a > 5){
    // console.log("a greater than 5");
    
// }else{
    // console.log("a is less than 5");
// }

//else if

// let a = 10
// if(a>=20 && a>40){
    // console.log("a is greater than 20");
// }else if(a>=40 && a>60){
    // console.log("a is greater than 40");
// }else if(a> 60){
    // console.log("a is too big")
// }
// else{
    // console.log("a is too small")
// }


// nested if

// let age = 19
// let license = true
// if(age>18){
    // console.log("you are eligible for drive");

    // if(license){
        // console.log("you have license");
    // }else{
   //     console.log("you need license");
    //}
// }else{console.log("you cant drive");

    // }

// let age = 20
// let membership = true
// if(age>=18){
//     if(membership){
//         console.log("ticket price 150")
//     }else{
//         console.log("ticket price 200")
//     }

// }else{
// if(membership){
//     console.log("price 50");
    
// }else{
//     console.log("price 100");
    
// }
// }

// switch case

// let day = "wednesday"

// switch (day) {
//     case "monday":
//         console.log("its monday");
//          break;

//         case "tuesday":
//         console.log("its tuesday");
//         break;

//          case "wednesday":
//         console.log("its wednesday");
//         break;


//     default:
//         console.log("not valid");
//         break;
// }


// loop


// for(let i=0;i<=10;i++)
//     console.log(i);
    
// for(let i=0;i<=10;i++){
//     if(i%2==0 ){
//         console.log("odd" ,i);
        
//     }else{
//         console.log("even" ,i);
        
//     }
    
        
// }

// 1.

// let mark = 40
// if(mark>=50){
//     console.log("pass");
    
// }else{
//     console.log("fail");
    
// }


// 2.

// let mark = 40
// if(mark>=90){
//     console.log("grade A");
// }else if(mark>=75){
//     console.log("grade B");
    
// }else if(mark>=50){
//     console.log("grade C");
    
// }else if(mark<50){
//     console.log("fail");
    
// }
    

    
// 3.

// let withdrawal = 600
// let balance = 900
// if(balance>=withdrawal){
//     if(withdrawal % 100 == 0){
//         console.log("transaction succesfull");
//     }else{
//         console.log("amount must be multiple of 100");
        
//     }
// }else{
//     console.log("insufficiant balance");
    
// }












// 4.

// let n = 5; 

// for (let i = 1; i <= 10; i++) {
//   console.log(n + " x " + i + " = " + (n * i));
// }



// let n = 5;

// for (let i = n; i >= 1; i--) {
//   let str = "";

//   for (let j = 1; j <= n - i; j++) {
//     str += " ";
//   }
//   for (let j = 1; j <= 2 * i - 1; j++) {
//     if (j === 1 || j === 2 * i - 1 || i === n) {
//       str += "*";
//     } else {
//       str += " ";
//     }
//   }

//   console.log(str);
// }





// let n = 5;

// // Upper part
// for (let i = 1; i <= n; i++) {
//   let str = "";
//   for (let j = 1; j <= n - i; j++) str += " ";
//   for (let j = 1; j <= 2 * i - 1; j++) {
//     if (j === 1 || j === 2 * i - 1) str += "*";
//     else str += " ";
//   }
//   console.log(str);
// }

// // Lower part
// for (let i = n - 1; i >= 1; i--) {
//   let str = "";
//   for (let j = 1; j <= n - i; j++) str += " ";
//   for (let j = 1; j <= 2 * i - 1; j++) {
//     if (j === 1 || j === 2 * i - 1) str += "*";
//     else str += " ";
//   }
//   console.log(str);
// }
//  let n = 4; // rows
//  let num = 1;

//  for (let i = 1; i <= n; i++) {
//    let str = "";
//    for (let j = 1; j <= i; j++) {
//      str += num + " ";
//      num++;
//    }
//    console.log(str);
//  }
//  let n = 5;

//  for (let i = 0; i < n; i++) {
//    let str = "";
//    let num = 1;

//    // spaces
//    for (let j = 0; j < n - i; j++) str += " ";

//    // numbers
//    for (let j = 0; j <= i; j++) {
//      str += num + " ";
//      num = num * (i - j) / (j + 1); // formula for Pascal’s
//    }

//    console.log(str);
//  }


//  function sumArray(arr) {
//   let sum = 0;
//   for (let i = 0; i < arr.length; i++) {
//     sum += arr[i];
//   }
//   return sum;
// }

// const numbers = [1, 2, 3, 4, 5];
// const total = sumArray(numbers);
// console.log(total); 

// function averageArray(arr) {
//   if (arr.length === 0) return 0; 
//   let sum = 0;
//   for (let i = 0; i < arr.length; i++) {
//     sum += arr[i];
//   }
//   return sum / arr.length;
// }
// const numbers = [10, 20, 30, 40];
// const avg = averageArray(numbers);
// console.log(avg);



//  function max(arr) {
//   return Math.max(...arr);
//  }
//  const numbr = [10,20,30,40,50];
//  console.log(max(numbr));

//  function min(arr) {
//     return Math.min(...arr);
// }
// const numbr = [10,20,30,40,50];
// console.log(min(numbr));

// function Positives(arr) {
//   return arr.map(num => Math.abs(num));
// }
//  const numbers = [-5, 3, -2, 0, 8,];
// const positive = Positives(numbers);

// console.log(positive); 
///dlt
// function sumArray(arr) {
//   if (!Array.isArray(arr)) {
//     throw new TypeError("Input must be an array");
//   }

//   return arr.reduce((sum, num) => sum + num, 0);
// }

// const numbers = [1, 2, 3, 4, 5];
// const total = sumArray(numbers);
// console.log(total);


// function findMinMax(arr) {
//   if (!Array.isArray(arr)) {
//     throw new TypeError("Input must be an array");
//   }
//   if (arr.length === 0) {
//     throw new Error("Array must not be empty");
//   }

//   let min = arr[0];
//   let max = arr[0];

//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i] < min) min = arr[i];
//     if (arr[i] > max) max = arr[i];
//   }

 // return { min, max };

//}



// console.log("javascript");
// console.log(Math.max(2,1,12,4,3,8));
// console.log(Math.PI);
// console.log(Math.abs(90,-90));
// console.log(Math.ceil(10.6));
// console.log(Math.floor(10.7));
// console.log(Math.round(10.2));
// console.log(Math.min(2,49,56,23,12,3,5));


//dom(html elementsine access cheyan)

//document.getElementById('div1').style.color.('red')
//java



//console.log("hello shimna");

// let name = "shimna"
// let age = 20

// console.log(name);
// console.log(age);



//data types
// string = "shimna"
// number = 23
// boolean = true/false
// Array = ["apple","mango"]
// object = {name: "shimna",age : 20}


//operators
// +add         5+2 7
// - substract  10-3 7
// * multiply    4*3 12
// / divide      9/3 3
// % reminder    7%2 1


//eg programm
let name = prompt("what is your name?");
console.log("hello"+name + "!");








