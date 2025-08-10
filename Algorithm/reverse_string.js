// my_project/reverse-string/index.js

function reverseAlphabet(str) {
  const alphabetPart = str.match(/[a-zA-Z]+/g)[0];
  const numberPart = str.match(/\d+/g)[0];
  const reversedAlphabet = alphabetPart.split('').reverse().join('');
  return reversedAlphabet + numberPart;
}

const inputString = "NEGIE1";
const result = reverseAlphabet(inputString);
console.log(result);