const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const port = 3000;

app.set('view engine', 'ejs');
// app.set("views", path.join(__dirname));
app.use(bodyParser.urlencoded( {extended : false}));

app.get('/',(req,res) =>{
    res.render('register');
});

app.post('/register', (req,res) =>{
    const {name, email, course, semester } = 
    req.body;
    console.log("Student Registered Successfully!!", {name, email, course, semester});
    res.send(`Registration successfull for ${name}`);
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});

