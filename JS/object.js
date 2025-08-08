//JSON -> JavaScript Object Notation
/*
{key: value, key: value}
{property1: value, property2: [v1,v2], property3: {key: value}}
*/

var emp={'eid': 101, 'ename': 'John', 'esal': 50000};
console.log(emp,typeof emp); // Output: {eid: 101, ename: 'John', esal: 50000}

console.log(Array.isArray(emp)); // Output: false

console.log(emp.eid, emp.ename, emp.esal); // Output: 101 John 50000
console.log(emp['eid'], emp['ename'], emp['esal']); // Recommended

for(var key in emp) {
    console.log(key, emp[key]); // Output: eid 101, ename John, esal 50000
}