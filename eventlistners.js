// const button = document.querySelector(".btn1");
// button.addEventListener("click",()=>{
//     console.log("Button clicked");
// })

// button.addEventListener("mouseover", () => {
//     console.log("Mouse Over");
// });

// button.addEventListener("mouseout", () => {
//     console.log("Mouse Out");
// });

// button.addEventListener("dblclick", () => {
//     console.log("Double Click");
// });

// const buttons = document.querySelectorAll(".btn1");

// buttons.forEach((button) => {
//     button.addEventListener("click", () => {
//         console.log("Button clicked");
//     });

//     button.addEventListener("mouseover", () => {
//         console.log("Mouse Over");
//     });

//     button.addEventListener("mouseout", () => {
//         console.log("Mouse Out");
//     });

//     button.addEventListener("dblclick", () => {
//         console.log("Double Click");
//     });
// });

const button = document.getElementById("btn2");
let sid;
button.addEventListener("click",()=>{
    sid= setTimeout(()=>{
      document.getElementById("inner").innerHTML="Hey I came";
    },7000)
})

const button1 = document.getElementById("btn3");
button1.addEventListener("click",()=>{
    clearTimeout(sid);
})
