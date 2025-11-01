console.log("js connected");

//Part 1: Objects

 //Q#1

//var car = {
  //brand: 'Toyota',
  //model: 'Corolla',
  //year: 2020
//};

//console.log(car.brand);
//console.log(car.model);
//console.log(car.year);

//Q#2

//car.color = 'red';
//delete car.year;

//console.log(car);

//Q#3

//var person = {
  //name: 'Ali',
  //age: 25
//};

//console.log(person.age);      // Dot notation
//console.log(person[age]);   // Bracket notation

//Q#4

//var student = {
  //name: 'Umair',
  //marks: 85
//};

//student.showMarks = function() {
  //alert(this.marks);
//};


//Q#5

//var user = {
  //name: 'Ali',
  //address: {
    //city: 'Lahore',
    //zip: 54000
  //}
//};

//console.log(user.address.city);


//Q#6

//var book = {
  //title: 'JavaScript Basics',
  //author: 'John Doe',
  //year: 2021
//};

//for (var key in book) {
  //console.log(key, book[key]);
//}

//Q#7

//var car = {
  //brand: 'Honda',
  //model: 'Civic'
//};

//if ('model' in car) {
  //console.log('Property exists!');
//} else {
  //console.log('Property not found!');
//}


//Q#8

//var obj = {
  //name: 'Ali',
  //age: 25,
  //city: 'Lahore'
//};

//var count = 0;
//for (var key in obj) {
  //count++;
//}

//console.log("Total properties:", count);


//Q#9

//var obj = {
  //name: 'Sara',
  //age: 22,
  //country: 'Pakistan'
//};

//var arr = [];
//for (var key in obj) {
  //arr.push(key);
//}

//console.log(arr);


//Q#10

//var animal = {
  //type: 'Cat',
  //color: 'Black'
//};

//var newAnimal = {};
//for (var key in animal) {
  //newAnimal[key] = animal[key];
//}

//console.log(newAnimal);



//Part 2: Constructors



//Q#1

//function Person(name, age) {
  //this.name = name;
  //this.age = age;
//}


//Q#2

//var p1 = new Person('Ali', 20);
//var p2 = new Person('Sara', 25);
//var p3 = new Person('Ahmed', 30);

//console.log(p1);
//console.log(p2);
//console.log(p3);

//Q#3

//function Person(name, age) {
  //this.name = name;
  //this.age = age;

  //this.sayHi = function() {
    //alert('Hi, ' + this.name);
  //};
//}

//var p1 = new Person('Ali', 20);
//p1.sayHi(); // will show "Hi, Ali"


//Q#4

/*function Person(name) {
  this.name = name;
  this.sayHi = function() {
    console.log('Hi, ' + this.name);
  };
}

var p1 = new Person('Ali');
var p2 = new Person('Sara');

p1.sayHi(); // "Hi, Ali"
p2.sayHi(); // "Hi, Sara"*/


//Q#5

/*function Person(name, age) {
  this.name = name;
  this.age = age || 18;  // agar age na di ho to default 18
}

var p1 = new Person('Ali', 20);
var p2 = new Person('Sara');

console.log(p1.age); // 20
console.log(p2.age); // 18*/


//Q#6

//var p1 = new Person('Ali', 22);
//p1.city = 'Karachi';

//console.log(p1.city); // Karachi

//Q#7

/*function Engine(type) {
  this.type = type;
}

function Car(brand, type) {
  this.brand = brand;
  this.engine = new Engine(type); // constructor inside another
}

var car1 = new Car('Toyota', 'Hybrid');
console.log(car1.engine.type); // Hybrid*/

//Q#8

//var p1 = new Person('Ali', 20);

//console.log(p1 instanceof Person); // true
//console.log(p1 instanceof Array);  // false

//Q#9

/*function Person() {
  return { name: 'Custom' }; // this ko replace kar dega
}

var p1 = new Person();
console.log(p1.name); // Custom*/

//Q#10

/*function Student(name, marks) {
  this.name = name;
  this.marks = marks;
}

var students = [
  new Student('Ali', 90),
  new Student('Sara', 85),
  new Student('Ahmed', 80)
];

console.log(students);*/


//Part 3: Prototypes

//Q#1

//function Person(name) {
  //this.name = name;
//}

//Person.prototype.greet = function() {
  //alert('Hello!');
//};

//Q#2

//var p1 = new Person('Ali');
//var p2 = new Person('Sara');

//console.log(p1.greet === p2.greet); // true (shared method)

//Q#3

//Person.prototype.species = 'Human';

//console.log(p1.species); // Human
//console.log(p2.species); // Human

//Q#4

//p1.greet = function() {
  //alert('Hi there!');
//};

//p1.greet(); // "Hi there!"
//p2.greet(); // "Hello!" (from prototype)

//Q#5

//console.log('greet' in p1);    // true
//console.log('species' in p2);  // true

//Q#6

//Person.prototype.eat = function() {
  //console.log(this.name + ' is eating.');
//};

//Person.prototype.sleep = function() {
  //console.log(this.name + ' is sleeping.');
//};

//Q#7

/*function Car(brand, year) {
  this.brand = brand;
  this.year = year;
}

Car.prototype.getInfo = function() {
  return this.brand + ' ' + this.year;
};

var c1 = new Car('Toyota', 2020);
console.log(c1.getInfo()); // Toyota 2020*/

//Q#8

//var c2 = new Car('Honda', 2022);
//console.log(c1.getInfo === c2.getInfo); // true

//Q#9

//console.log(c1.constructor === Car); // true
//console.log(p1.constructor === Person); // true

//Q#10


/*function Animal() {}
Animal.prototype.eat = function() {
  console.log('Animal is eating');
};

function Dog() {}
for (var key in Animal.prototype) {
  Dog.prototype[key] = Animal.prototype[key];
}

var d1 = new Dog();
d1.eat(); // "Animal is eating"*/
