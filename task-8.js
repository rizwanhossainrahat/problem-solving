// task-8


const numbers = [1, 2, 3, 2, 4, 1, 5, 3, 6];


function getUniqueNumbers(arr) {
  return [...new Set(arr)]; 
}


const uniqueNumbers = getUniqueNumbers(numbers);
console.log(uniqueNumbers);
