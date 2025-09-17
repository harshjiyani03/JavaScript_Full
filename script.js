

// function showStudentName() {
//     let username = document.getElementById("student").value;
//     document.getElementById("output").innerText = "Student Name: " + username;
// }


// -----------------------------------------------------------------------------------------------------------------
// todo : && means both conditons are must be true after this result printed true  
// let a = 222;
// let b = 222;
// let con8 = (a === b)
// let con9 = (a == b)
// console.log("this condtion is", con8 && con9)

//---------------------------------------------------------------------------------------------------------

//todo ternary is one and only op. who contains three or more conditions
// ternary oprators
// let a = 19;
// let b = a > 20 ? "yeass" : "noo";
// console.log(b);
//---------------------------------------------------------------------------------------------------------

// todo switch case
// const expr = "Papayas";
// switch (expr) {
//     case "Oranges":
//         console.log("Oranges are $0.59 a pound.");
//         break;
//     case "Mangoes":
//     case "Papayas":
//         console.log("Mangoes and papayas are $2.79 a pound.");

//         break;
//     default:
//         console.log(`Sorry, we are out of ${expr}.`);
// }
//--------------------------------------------------------------------------------------------------------

// todo switch case
// let hu = prompt("enter your time");
// switch (hu) {
//     case "10AM":
//         console.log("late");
//         break;
//     case "12pm":
//         console.log("too late ");
//         break;
//     case "2pm":
//         console.log("fired");
//         break;
//     default:
//         console.log(`Sorry, we are out of ${hu}.`);
// }
//---------------------------------------------------------------------------------------------------------


//todo else if 
// let marks = prompt("enter your subtotal");
// marks = Number(marks); // Convert input to number
// if (marks >= 690) {
//     console.log("Grade A");
// } else if (marks >= 600) {
//     console.log("Grade B");
// } else if (marks < 600 && marks >= 0) {
//     console.log("Grade C");
// } else {
//     console.log("Invalid marks entered.");
// }

//----------------------------------------------------------------------------------------------------------
//todo loop
// for (let i = 0; i <= 100; i++) {
//     console.log("the number is", i);
// }
//------------------------------------------------------------------------------------------------------------
//todo str seprate 
// let str ="hello";
// for (let  i of  str) {
//     console.log ("i",i);
// } 
//------------------------------------------------------------------------------------------------------------
// todo:  string replace method
// let str = "hello"
// console.log(str.replace("h","y"));

//--------------------------------------------------------------------------------------------------------------
// ! create own username 
// let fullname =  prompt  ("enter your full name");
// let username = "@"+ fullname + fullname.length  ;
//  console.log (username);

//! make rendom 
// let fullname = prompt("Enter your full name");
// let randomNumber = Math.floor(Math.random() * 10000);  
// let username = "@" + fullname + randomNumber;
// console.log(username);

//----------------------------------------------------------------------------------------------------------------
// ? arrays

 citys =   ["amreli", "ahemdbad" , "surat" ,"navsari" ,"baroda"];
 console.log (citys[1]);
//-----------------------------------------------------------------------------------------------------------------
  
  //? loops in array
  
  // citys =   ["amreli", "ahmdbad" , "surat" ,"navsari" ,"baroda"];
  //   for (let i = 0 ; i < citys.length; i++  ) {
  //       console.log(citys[i].toUpperCase());
  //   }

//--------------------------------------------------------------------------------------------
   //? array
// let marks =[67,56,76,43];
// let sum = 0;
// for (let val of marks){
//   sum += val ;
// }
// let avg  = sum  / marks.length;
// console.log(`avg marks = ${avg}`); 

// ==========================================================================================================
