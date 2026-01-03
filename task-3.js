// task-3

function square(num) {
  return num * num;
}


function double(num) {
  return num * 2;
}


function addFive(num) {
  return num + 5;
}

function composedFunction(num) {
  return addFive(double(square(num)));
}


console.log(composedFunction(3));
