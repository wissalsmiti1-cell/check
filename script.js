//ex1
function reverseString(ch){
return ch.split("").reverse().join("")
}
console.log(reverseString("hello"))

//ex2
function countCharacters(str) {
  /return str.length;
}
console.log(countCharacters("hello"))

//ex3
function capitalizeWords(sentence) {
  /let words = sentence.split(" ");
   for (let i = 0; i < words.length; i++) {
      words[i] = words[i][0].toUpperCase() + words[i].slice(1);
}

return words.join(" ");
}
console.log(capitalizeWords("hello my students"))


//ex4
function Maximum(tab) {
  return Math.max(...tab);
}
/console.log(Maximum([2,4,62,13]))


//ex5
function minimum(tab) {  
  return Math.min(...tab);
}
console.log(minimum([2,4,62,13]))


//ex6
function sumArray(arr) {
  let sum = 0;
  for (let num of arr) {
    sum += num;
  }
  return sum;
}
console.log(sumArray([2,4,62,13]))


//ex7
function filterArray(tab) {
  let aux= [];
  for (let i=0;i<tab.length , i++) {
    if (tab[i]>10) {
      aux.push(tab[i]);
    }
    return aux;
  }
//console.log(filterArray([1,7,22,5,14,9,36]))
  

//ex8
function factorial(f) {
 let x= 1;

  for (let i = 1; i <= x; i++) {
    x *= i;
  }

  return x;
}
console.log(factorial(4))


//ex9
function isPrime(num) {
 if (num <= 1) return false;

 for (let i = 2; i <= Math.sqrt(num); i++) {
   / if (num % i === 0) {
      return false;
    }
  }
  return true;
}
console.log(isPrime(15))


//ex10
function fibonacci(terms) {
    if (terms <= 0) return [];
    if (terms === 1) return [0];
    let sequence = [0, 1];
    for (let i = 2; i < terms; i++) {
        sequence.push(sequence[i - 1] + sequence[i - 2]);
    }
    return sequence;
}