// let str ="Sunil kiran"
// console.log(str.length)
// console.log(str[0])
// let ns = "D"+str.slice(1);
// console.log(ns);
// console.log(str.charAt(0))
// console.log(typeof ns)
// // // //Common String methods
// console.log(str.toUpperCase())
// console.log(str.toLowerCase())
// console.log(str.includes("Sun"))
// console.log(str.startsWith("D"))


let arr = [10,20,30,40]
console.log(arr.length)

arr[0]=34
console.log(arr)

arr.push(99)
console.log(arr)

arr.shift()
console.log(arr)

let arr2 = arr.map(x=>x*2)
console.log(arr2)
let arr1 = arr.filter(x=>x>40)
console.log(arr1)

let x = arr.reduce((a,b)=>a+b)
console.log("reduce op"+x)
//(a,b)=>a+b
//b=10 20 => 30
//b=30 30 => 60
//b=60 40 => 100

// //ES6 
// //ARrow , split , destructuring array 

// var a = 10
// console.log(a)
// a=400
// console.log(a)
// var a = 800
// console.log(a)

// let a =100
// a=900
// console.log(a)

// for(let a = 1 ;a<20;a++){
//     console.log(a)
// }
// console.log(a)

// let a =999.67
// console.log(typeof a)
// console.log(a)
// let a
// console.log(a)

// const d =100;
// d=300
// console.log(d)

let objectinfo = {
    "id":105,
    "userName":"Ragini",
    "pwd":"6789"
}
console.log(objectinfo.id)
console.log(objectinfo.userName)



