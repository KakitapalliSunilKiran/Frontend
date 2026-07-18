// function fun1()
// {
//     var a= 100;
//     function func2(){
//         console.log(a);
//     }
//     a=200
//     return func2;
//   // func2()
// }
// var d = fun1();
// console.log(d);
// d();
// const id = Symbol("id")
// const id2 = Symbol("id")

//Function Statement or Function declaration

function diplay(){
  console.log("Hey guys")
}
diplay();

//Function Expression

let a = function(){
  console.log("Hey I am in function expression")
}
a();

//Function declaration


//Anonymous function
// function(){
//   console.log("Hey I am in function expression")
// }

//Named Function Expression
// let b = function sample(){
//   console.log("Hey I am in function expression")
// }
// sample();

//Difference between Parameters and Arguements 

let aa = function(p1){
  p1(100);
  console.log("Hey I am in function expression"+p1)
}
aa(function(x){console.log(x)});


//First class function


//Arrow function
let arrow = ()=>{
  console.log("Hey I am in Arrow function");
}
arrow();

setTimeOut
