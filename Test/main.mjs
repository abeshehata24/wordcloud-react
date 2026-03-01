// Creating an object 'person'
let person = {
  name: "John",
  greet: function() {
    console.log("Hello, " + this.name);
  }
};

// Creating another object 'student' which inherits from 'person'
let student = {
  course: "Mathematics"
};

// Set the prototype of 'student' to 'person'
student.__proto__ = person;

// Now 'student' can access the properties and methods of 'person'
console.log(student.name);  
student.greet();           