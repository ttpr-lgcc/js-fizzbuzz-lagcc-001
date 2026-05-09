'use strict';

let fizzbuzz = function (num) {
	const result = num % 3 == 0 && num % 5 == 0 ? "FizzBuzz"
		: num % 3 == 0 ? "Fizz"
			: num % 5 == 0 ? "Buzz"
				: num;

	return result;

};

module.exports = fizzbuzz; 