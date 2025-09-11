var MongoClient = require('mongodb').MongoClient;
var url = 'mongodb://localhost:27017/';

MongoClient.connect(url, function(err, db) {
    // console.log("This is mongodb");
    if (err) throw err;
    var dbo = db.db("myFirstDatabase");
    var query = { address: "Highway 37"};
    dbo.collection("customers2").find(query).toArray(function(err, result){
        if (err) throw err;
        console.log(result);
        db.close();
    });  
});