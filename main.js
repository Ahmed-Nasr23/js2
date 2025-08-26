let studentGrades = [10, 20, 30, 40, 50, 60, 70];

function getAverage(grades) {
  let sum = 0;
  for (let i = 0; i < grades.length; i++) {
    sum += grades[i];
  }

  let average = sum / grades.length;
  console.log(average);

  if (average >= 50) {
    console.log("passed");
    return true;
  } else {
    console.log("failed");
    return false;
  }
}

function filterPassed(grades) {
  return grades.filter(grade => grade >= 50);
}

function doubleGrades(grades) {
  return grades.map(grade => Math.min(grade + 10));
}

console.log(studentGrades);

getAverage(studentGrades);

let passedGrades = filterPassed(studentGrades);
console.log( passedGrades);

let doubledGrades = doubleGrades(studentGrades);
console.log(doubledGrades);