var MongoClient = require('mongodb').MongoClient;
var url = 'mongodb://localhost:27017/mydb';

MongoClient.connect(url, function(err, db) {
    // console.log("This is mongodb");
    if (err) throw err;
    var dbo = db.db("mydb");
    var myquery = { address: "Highway 37"};
    var newvalues = { $set: {name: "Mickey", address: 'Canyon 123'}};
    dbo.collection("customers").updateOne(myquery,newvalues, function(err, result){
        if (err) throw err;
        console.log('1 document updated');
        db.close();
    });  
});