'use strict';

let fizzbuzz = function(num){
	// Write your code here

	if(num % 15 === 0){
		return "FizzBuzz"
	} else if(num % 5 === 0){
		return "Buzz"
	} else if(num % 3 === 0){
		return "Fizz"
	} 
	return num;
};

module.exports = fizzbuzz; 

console.log(fizzbuzz(8))
console.log(fizzbuzz(9))
console.log(fizzbuzz(30))
console.log(fizzbuzz(10))