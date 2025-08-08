class Parent{
    constructor(a){
        console.log(`P cons ${a}`)
    }
    money(){
        console.log("Parent")
    }
}
class Child extends Parent{
    constructor(a,b){
        super(a);
        console.log(`C cons ${b}`)
    }
    money(){
        console.log("Child")
    }
}
let c=new Child(10,20);
c.money();