//Map - key value pairs data store
let student = new Map();
student.set("name","sweni");
student.set("age",20);
student.set("course", "Msc-it");
console.log(student.get("name"));
console.log(student.has("age"));
console.log(student.size);
student.delete("age");
console.log(student.size);



// Set - unique values
let n = new Set();
n.add(10);
n.add(20);
n.add(30);
console.log(n.has(20));
n.delete(20);
console.log(n.has(20));
console.log(n.size);

