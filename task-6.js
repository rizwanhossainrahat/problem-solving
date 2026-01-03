// task-6
const numbers = [1, 2, 3, 4, 5, 6, 7, 8];


function sumEvenNumbers(arr) {
  return arr.reduce((sum, num) => {
    if (num % 2 === 0) {
      return sum + num; 
    }
    return sum; 
  }, 0); 
}


const sumOfEvens = sumEvenNumbers(numbers);
console.log(sumOfEvens);
