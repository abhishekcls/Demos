numbers = [1,2,3,4,5];

var sum = numbers.reduce(function (acc,currVal){
    return acc + currVal;
},10);

function max(a, b){
    return a < b ? a : b;
}

//console.log(numbers.reduce(max)); // Output: 5

console.log(sum); // Output: 
