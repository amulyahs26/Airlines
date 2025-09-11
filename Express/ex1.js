var express = require('express');
var app = express();

app.get('/',function(req,res){
    res.send("Hii Harman, This is your first node JS apllication")

});

app.listen(3000);