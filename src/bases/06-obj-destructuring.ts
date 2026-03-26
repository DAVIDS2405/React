const person = {
  id: 1,
  name: "John",
  age: 30,
};

const { id, name: personname, age } = person;
console.log({ id, personname, age });

interface Hero {
  id: number;
  name: string;
  age: number;
  // rank: string | undefined;
  rank?: string;
}

const useContext = ({ id, name, age, rank = "sin rango" }: Hero) => {
  return {
    keyname: "value",
    user: {
      id,
      name,
      age,
    },
    rank: rank,
  };
};
const context = useContext(person);
const {
  rank,
  keyname,
  // user: { name },
  user,
} = useContext(person);
console.log(context);
const { name } = user;
console.log({ rank, keyname, name });
