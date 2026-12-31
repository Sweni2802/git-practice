//Rest
let fruits = ["Apple", "Mango", "Banana", "Orange"];
let [fruit1, fruit2, ...rest] = fruits;
console.log(fruit1);   
console.log(fruit2);    
console.log(rest);

//Spread
let numbers = [10,20,30];
console.log(Math.max(...numbers));