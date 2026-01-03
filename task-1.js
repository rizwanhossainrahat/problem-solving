// 1.Task: 

const people = [
  { name: "Rafi", age: 25, gender: "male" },
  { name: "Ayesha", age: 22, gender: "female" }
];

const result = people
  .filter(p => p.gender !== "female")
  .map(p => p.name);

console.log(result);




