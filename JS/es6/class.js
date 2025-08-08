class Demo{
    name='abc'
    constructor(){
        this.id=1;
        console.log("cons")
    }
    disp(){
        console.log(`Hello ${this.name}`)
    }
}

let obj=new Demo();
obj.disp();
console.log(obj,typeof obj)