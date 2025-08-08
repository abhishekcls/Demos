let a=10;

function abc(){
    //console.log(a);//error
    let a=20;
    console.log(a);
    if(true){
        const a =30;
        console.log(a);
    }
    console.log(a);
}

abc();
console.log(a);