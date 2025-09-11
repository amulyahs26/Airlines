var MongoClient = require('mongodb').MongoClient;
var url = 'mongodb://localhost:27017/myFirstDatabase';

MongoClient.connect(url, function(err, db) {
    // console.log("This is mongodb");
    if (err) throw err;
    var dbo = db.db("myFirstDatabase");
    dbo.createCollection("customers1", function(err, result){
        if (err) throw err;
        console.log("Collection created");
        db.close();
    });  
});