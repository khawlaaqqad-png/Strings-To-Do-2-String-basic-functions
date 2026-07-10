// 1. Reverse String
function reverseString(str) {
    let result = "";
    for (let i = str.length - 1; i >= 0; i--) {
        result += str[i];
    }
    return result;
}
console.log(reverseString("creature"));
console.log(reverseString("hello"));

// 2. Remove Even-Length Strings
function removeEvenLengthStrings(arr) {
    for (let i = arr.length - 1; i >= 0; i--) {
        if (arr[i].length % 2 === 0) {
            arr.splice(i, 1);
        }
    }
    return arr;
}
let arr1 = ["Nope!", "Its", "Kris", "starting", "with", "K!", "(instead)", "of", "Chris", "with", "c", ".."];
removeEvenLengthStrings(arr1);
console.log(arr1);

let arr2 = ["hi", "hello", "hey", "world", "js"];
removeEvenLengthStrings(arr2);
console.log(arr2);

// 3. Integer to Roman Numerals
function intToRoman(num) {
    let values = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1];
    let symbols = ["M", "CM", "D", "CD", "C", "XC", "L", "XL", "X", "IX", "V", "IV", "I"];
    let result = "";

    for (let i = 0; i < values.length; i++) {
        while (num >= values[i]) {
            result += symbols[i];
            num -= values[i];
        }
    }
    return result;
}
console.log(intToRoman(349));
console.log(intToRoman(444));
console.log(intToRoman(58));

// 4. Roman Numerals to Integer
function romanToInt(roman) {
    let map = {
        "I": 1,
        "V": 5,
        "X": 10,
        "L": 50,
        "C": 100,
        "D": 500,
        "M": 1000
    };

    let result = 0;
    for (let i = 0; i < roman.length; i++) {
        let current = map[roman[i]];
        let next = map[roman[i + 1]];

        if (next && current < next) {
            result -= current;
        } else {
            result += current;
        }
    }
    return result;
}
console.log(romanToInt("III"));
console.log(romanToInt("DCIX"));
console.log(romanToInt("MXDII"));