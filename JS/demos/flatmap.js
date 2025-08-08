let myarr=[1,2,3,4,5];
let myarr2 = myarr.map(x => x * 2);
console.log(myarr2); // Output: [2, 4, 6, 8, 10]

let myarr3 = myarr.map(x => [x *2]);
console.log(myarr3); // Output: [[2], [4], [6], [8], [10]]

let myarr4 = myarr.flatMap(x => [x * 2]);
console.log(myarr4); // Output: [2, 4, 6, 8, 10]
