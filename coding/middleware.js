var express = require('express');
var app = express();

function middleware1(req,res,next){
    console.log("This is first middleware!!");
    next();
}

function middleware2(req,res,next){
    console.log("This is the second middleware!!");
    next();
}

function middleware3(req,res,next){
    console.log("This is the third middleware!!");
    res.send("All middleware executed!!");
}

app.get('/',middleware1,middleware2,middleware3);

app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
})

