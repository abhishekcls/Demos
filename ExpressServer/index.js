const express=require('express');
const app=express();

app.get('/',(req,res)=>{
    console.log('Request received at root path');
    res.send('Hello World!');
});

app.listen(9000,()=>{
    console.log('Server is running on port 9000');
});