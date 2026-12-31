function Student(name, age, course) 
{
  this.name = name;
  this.age = age;
  this.course = course;
}
let s1=new Student("jigar",20,"MscIT");
let s2=new Student("risha",21,"Mca");
let s3=new Student("riya",22,"bca");
console.log(s1.name,s1.age,s1.course);
console.log(s2.name,s2.age,s2.course);
console.log(s3.name,s3.age,s3.course);