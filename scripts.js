for (let i = 0; i <= 10; i++) {
  console.log(i);
}

for (let i = 0; i <= 20; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}

// დაბეჭდეთ ის რიცხვები 1-დან 30-ის ჩატვლის, რომელთა 3-ზე გაყოფისას
// მიღებული ნაშთი არის 2.

let sum = 0;

for (let i = 10; i <= 20; i++) {
  sum += i;
}

console.log(sum);

const arr1 = [1, 10, 3, 4, 5];

let sum1 = 0;

for (let i = 0; i <= arr1.length - 1; i++) {
  sum1 += arr1[i];
}

console.log(sum1);

const arr2 = [12, 10, 3, 20, 5];
let sum2 = 0;

for (let i = 0; i < arr2.length; i++) {
  if (arr2[i] > 10) {
    sum2 += arr2[i];
  }
}

console.log(sum2);

const arr3 = [12, 10, 3, 20, 5, 15];

let count = 0;

for (let i = 0; i < arr3.length; i++) {
  if (arr3[i] > 10) {
    count++;
  }
}

console.log(count);

// ამოცანა 1:
// შექმენით array, რომელშიც იქნება 6 ელემენტი, საიდანაც ორი იქნება
//  უარყოფითი. კონსოლში გამოსახეთ ეს ორი ელემენტი For loop-ის დახმარებით

// ამოცანა 2:
// შექმენით array, რომელშიც იქნება 9 ელემენტი, საიდანაც 4 იქნება
//  უარყოფითი. დაითვალეთ ამ უარყოფითი რიცხვების ჯამი

// ამოცანა 3:
// შექმენით array, რომელშიც იქნება 9 ელემენტი, საიდანაც 4 იქნება
//  უარყოფითი. დაითვალეთ დადებითი რიცხვების ჯამი

// object

const person = {
  name: "Adrian",
  age: 25,
  city: "Tbilisi",
  IsStudent: true,
};

console.log(person);

console.log(person.name);
console.log(person.age);

person.age = 30;

console.log(person.age);

const p = document.querySelector("p");

p.textContent = person.age;
p.textContent = person.name;
