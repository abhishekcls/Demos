var scores = [10, 11,1,100,2,300,22];
console.log(scores); // Output: [10, 20, 30, 40, 50]
scores.sort(function(a, b) {
    return a - b;
});
console.log(scores); // Output: [10, 20, 30, 40, 50]

