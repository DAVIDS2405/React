function greet(name: string): string {
  return `Hello, ${name}!`;
}

const greet2 = (name: string): string => `Hello, ${name}!`;

const message = greet("John");
const message2 = greet2("Jane");

console.log(message, message2);

function getUser() {
  return {
    id: 1,
    name: "John",
    age: 30,
  };
}

const getUser2 = () => ({
  id: 2,
  name: "Jane",
  age: 25,
});

const user = getUser();
const user2 = getUser2();
console.log(user, user2);

const myNumbers: number[] = [1, 2, 3, 4, 5];

// myNumbers.forEach(function (number) {
//   console.log(number);
// });
myNumbers.forEach((number) => console.log(number));
