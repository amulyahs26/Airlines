var express = require('express');
var app = express();

app.get('/', function(req, res){
    res.send("Hi Harman, This is yor first node JS application")
});
app.get('/hello', function(req, res){
    res.send("Hello World, Amulya!");
});

app.get('/hello2', function(req, res){
    res.send("Hello World, Amulya!");
});

app.get('/hello', function(req, res){
    res.send("you just called the post method at '/hello' !\n");
});

app.get('/:id', function(req, res){
    res.send("The id you specified is " + req.params.id);
});

app.get('/things/:name/:id', function(req, res){
    console.log("Req url", req.url)
    res.send("The id " + req.params.id + "and name is: " + req.params.name);
});
//create a server object:
app.listen(5000); //the server object listens on port 8080