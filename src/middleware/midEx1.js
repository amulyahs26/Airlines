var express = require('express');
var app = express();
app.use(function(req, res, next){
    console.log('%s %s', req.method, req.url);
    next();
});
app.use(function(req, res, next){
    console.log("Middleware 2");
    next();
});
app.get('/', function(req, res, next){
    console.log("Inside /")
    res.send('Welcome class!');
});
app.get('/help', function(req, res, next){
    console.log("Inside help")
    res.send("How can i help you!");
});
app.use(function(req, res, next){
    console.log("Middleware 3");
    next();
})
var server = app.listen(8000, function (){
    var host = server.address().address
    var port = server.address().port
});
