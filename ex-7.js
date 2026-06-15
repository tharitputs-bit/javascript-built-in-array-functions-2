function isPalindrome(string) {
  // Start coding here
  let isString = string.trim() === string.trim().split('').reverse().join('')
  return isString;
}

//Example case
console.log(isPalindrome("reviver"));// true
console.log(isPalindrome("บวบ"));// true
console.log(isPalindrome("deliver"));// false