function add(...nums){//rest
    let total=0;
    for(let n of nums){
        total+=n;
    }
    console.log(`Total is ${total}`);
}

add(1)
add(1,2)
add(33,57,8,8,9,4,8,6,0)

let arr1=[3,7,4];
let arr2=[...arr1];
arr1[2]=100
add(...arr1);//spread
add(5,...arr1);

console.log(arr1,arr2)