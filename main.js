// console.log("JS file is linked Successfully!")

// reverse String function

// method 1
function reverseString(str) {
  var result = "";
  for (var i = str.length - 1; i >= 0; i--) {
    result = result + str[i];
  }
  return console.log(result);
}

var ch = "javascript";

// reverseString(ch)

// method 2
function reverseStr(str) {
  return str.split("").reverse().join("");
}

// console.log(reverseStr(ch));

// Count characters

function countStr(str) {
  return console.log(str.length);
}

var a = "Hello world javascipt.";

// countStr(a)

// count char except spaces

function countCh(str) {
  var count = 0;
  for (var el of str) {
    if (el != " ") {
      count += 1;
      // count = count + 1
    }
  }
  return console.log(count);
}

// countCh(a)

// find max and min in array

// arr = [4, 6, 1, 10]

// min = 1

// max = 10

function maxAndMin(arr) {
  var min = arr[0];
  var max = arr[0];
  for (var el of arr) {
    if (el < min) {
      min = el;
    } else {
      max = el;
    }
  }
  return console.log([min, max]);
}

// arr = [4, 6, 1, 10];

// maxAndMin(arr)

function findMaxMin(arr) {
  return console.log([Math.min(...arr), Math.max(...arr)]);
}

arr = [4, 6, 1, 10];

// findMaxMin(arr)

// console.log(...arr)

// check prime number

// n = 9

function checkPrime(n) {
  if (n % 2 == 0 || (n % 3 === 0 && n != 3)) {
    return console.log("Not prime");
  } else {
    return console.log("Prime");
  }
}

// checkPrime(21)

function sumOfArray(arr) {
  var sum = 0;
  for (var el of arr) {
    sum += el;
  }
  return console.log(sum);
}

sumOfArray([10, 20, 30]);

//factorial of a number
function factorial(n) {
  var fact = 1;
  for (var i = 1; i <= n; i++) {
    fact *= i;
  }
  return console.log(fact);
}

factorial(14);
// filter array

function filtrerTableau(tableau) {
  let resultat = [];

  for (let i = 0; i < tableau.length; i++) {
    if (tableau[i] > 10) {
      resultat.push(tableau[i]);
    }
  }

  return resultat;
}

let nombres = [5, 12, 8, 20, 15, 3];

console.log(filtrerTableau(nombres));

// check prime number

function estPremier(n) {
  if (n < 2) {
    return false;
  }

  for (let i = 2; i < n; i++) {
    if (n % i === 0) {
      return false;
    }
  }

  return true;
}

console.log(estPremier(7));
console.log(estPremier(10));

// Fibonacci sequence
function fibonacci(nombreDeTermes) {
  let suite = [];

  let a = 0;
  let b = 1;

  for (let i = 0; i < nombreDeTermes; i++) {
    suite.push(a);

    let suivant = a + b;
    a = b;
    b = suivant;
  }

  return suite;
}

console.log(fibonacci(10));
