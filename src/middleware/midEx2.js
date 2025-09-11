var express = require('express');
var app = express();

app.use(function(req, res, next){
    console.log("Start");
    next();
});

app.use('/hello', function(req, res, next){
    console.log('Start hello');
    next()
});

app.use('/hello', function(req, res, next){
    console.log('Start help');
    next()
});

app.get('/', function(req, res, next){
    res.send("Middle");
    next();
});

app.use('/help', function(req, res){
    console.log("End help")
});
app.use('/hello', function(req, res){
    console.log("end hello");
    res.send("Inside hello");
    next();
});

app.use('/', function(req, res){
    console.log("End default");
});
var server = app.listen(8000, function (){
    var host = server.address().address
    var port = server.address().port
});
