// // 1) ცვლადების შექმნა
// const age = 13;
// const name = "Luka";
// const address = "Tbilisi"
// const friends = ["Nika", "Saba", "Andria", "Goga maswavlebeli"];

// //2) ცვლადების შენახვა LocalStorage - ში.
// localStorage.setItem("age", age);
// localStorage.setItem("name", name)
// localStorage.setItem("address", address)
// localStorage.setItem("friends", friends)

//დავალება 2
let name = "Luka";
let age = 16;
let city = "Tbilisi";
let colors = ["red", "blue", "green"];

localStorage.setItem("name", name);
localStorage.setItem("age", age);
localStorage.setItem("city", city);
localStorage.setItem("colors", colors);

console.log(localStorage.length);

localStorage.removeItem("age");
localStorage.removeItem("city");

let savedName = localStorage.getItem("name");
let savedColors = localStorage.getItem("colors");

console.log(savedName);
console.log(savedColors);