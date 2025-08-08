var games=['football','cricket','tennis','basketball'];
games.push('hockey');

console.log(games.join(' - '));

console.log(games,typeof games);

console.log("----for loop----");
for(var i=0;i<games.length;i++){
    console.log(games[i]);
}   

console.log("----while loop----");
var i=0;
while(i<games.length){
    console.log(games[i]);
    i++;
}  

console.log("----do..while loop----");
var i=0;
do{
    console.log(games[i]);
    i++;
}while(i<games.length)

console.log("----for..in loop----");
for(var index in games){
    console.log(index,games[index]);
}

console.log("----forEach----");
function disp(value,index,array){
    console.log(index,value,array);
}
games.forEach(disp);