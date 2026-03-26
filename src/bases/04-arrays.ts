// const myArray: (number | string)[] = [1, 2, 3];
const myArray: number[] = [1, 2, 3];
myArray.push(11);

console.log(myArray);

for (let i = 0; i < myArray.length; i++) {
  console.log(myArray[i] + 1);
}
