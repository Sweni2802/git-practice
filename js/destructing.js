//define:-extract values from an array or object and store them in separate variables

let arr=["sweni","shah"];
let [firstName, surname]=arr;
console.log(firstName); 
console.log(surname);

let demo = "abc";
let [x,y,z] = demo;
console.log(x,y,z); 

let numbers = [10, 20, 30];
let [a, , c] = numbers;
console.log(a); 
console.log(c);

let student = 
{
  name: "sweni",
  age: 20,
  city: "Surat"
};

for (let [key, value] of Object.entries(student)) 
{
  console.log(key, value);
}

let map = new Map([
  ["name", "paryusha"],
  ["age", 22]
]);

for (let [key, value] of map) {
    console.log(key, value);
}

let fruits = ["Apple", "Mango", "Banana", "Orange"];
let [fruit1, fruit2, ...rest] = fruits;
console.log(fruit1);   
console.log(fruit2);    
console.log(rest);

let employee = {
    empname: "Amit",
    salary: 25000,
    city: "Surat"
};

let { empname, salary, city } = employee;

console.log(empname);
console.log(salary);
console.log(city);