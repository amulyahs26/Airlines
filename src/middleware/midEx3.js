const express = require("express");
const morgan = require("morgan");
const helmet = require("helmet");
const app = express();

//middleware
app.use(morgan("common"))
app.use(helmet());

const port = 3000;

app.get("/", (req, res) => {
    res.json({
        message:"Hello Stranger! How are you?",
    });
});

//Listen
app.listen(port, () =>{
    console.log(`Listening on port: ${port}`);
});

var server = app.listen(8000, function (){
    var host = server.address().address
    var port = server.address().port
});