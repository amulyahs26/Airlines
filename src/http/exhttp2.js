var http = require('http');

//create a server object:
http.createServer(function ( req, res){
    res.writeHead(200, { 'Content-Type': 'text/html'});
    res.write('Hello world!');
    res.end();
}).listen(3000); //the server object listens on port 8080