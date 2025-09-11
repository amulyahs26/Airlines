var http = require('http');

//create a server object:
http.createServer(function ( req, res){
    
    res.write('Hello world!');
    res.end();
}).listen(3000); //the server object listens on port 8080