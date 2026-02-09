// functions.js

export function add(a, b) {
  return a + b;
}

export function subtract(a, b) {
  return a - b;
}

export function multiply(a, b) {
  return a * b;
}

export function divide(a, b) {
  if (b === 0) return null;
  return a / b;
}

export function reverseString(str) {
  return str.split("").reverse().join("");
}

export function isPalindrome(str) {
  const reversed = str.split("").reverse().join("");
  return str === reversed;
}

export function findMax(arr) {
  if (arr.length === 0) return null;
  return Math.max(...arr);
}