var arr=[1,2,3,4,5];

console.log(arr)

function square(x) {
    return x * x;
}

var res=arr.map(square);
console.log(res); // Output: [1, 4, 9, 16, 25]

function isEven(x) {
    return x % 2 === 0; 
}
var evens=arr.filter(isEven);
console.log(evens); // Output: [2, 4]

