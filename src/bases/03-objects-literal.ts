interface Address {
  street: string;
  city: string;
  state: string;
  zip: string;
}

interface Person {
  name: string;
  age: number;
  address?: Address;
}

const person: Person = {
  name: "John",
  age: 30,
  address: {
    street: "123 Main St",
    city: "Anytown",
    state: "CA",
    zip: "12345",
  },
};

console.log(person);

// const person2 = {... person}
// const person3 = structuredClone(person);

// person2.name = "Jane";

// console.log(person, person2);
