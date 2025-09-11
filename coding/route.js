const express = require('express');
const app = express();

app.get('/',(req,res) =>{
    res.send("Welcome to home page");
})

app.get('/about',(req,res) =>{
    res.send("This is about page!! you can give summary about you here!! ")
})

app.get('/contact', (req,res) =>{
    res.send("This is contact page!! Please provide you contact and address here to reach you!!");
})

app.get('/Achievements', (req,res) =>{
    res.send("This is achivements and awards page!! you acn add your achievement and awards here!! ");
})

app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
})