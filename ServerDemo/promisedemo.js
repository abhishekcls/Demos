/*
var delay=function(seconds){
    return new Promise(function(resolve){
        setTimeout(resolve,seconds*1000);
    });
}

delay(2).then(function(){
    console.log("2 seconds have passed");
});
*/
let delay=seconds=>{
    return new Promise(resolve=>setTimeout(resolve,seconds*1000));
}

delay(1).then(()=>console.log("1 second have passed"));
delay(2).then(()=>console.log("2 seconds have passed"));

let delay2=seconds=>{
    return new Promise(resolve=>setTimeout(()=>resolve(`${seconds} seconds completed`),seconds*1000));
}

delay2(3).then(message=>console.log(message));
delay2(3).then(message=>message.toUpperCase())
.then(message=>message+"!!!")
.then(message=>console.log(message));