var events = require('events');

var eventEmitter = new events.EventEmitter();

var  connectHandler = function connected(){
    console.log('connection succesfull,');

    eventEmitter.emit('data_recevied');
}

eventEmitter.on('connection', connectHandler);

eventEmitter.on('data_received', function(){
    console.log('data received successfully.');
});

eventEmitter.emit('connection');
console.log("Program ended");
