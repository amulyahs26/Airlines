const express = require('express');
const app = express();
const cookieparser = require('cookie-parser');

app.use(cookieparser());

app.get("/setcookie", (req,res) =>{
    res.cookie("name","Amulya", {maxAge:86400, httpOnly:true});
    return res.send('Cookie has been set');
});

app.get("/getcookie", (req,res) =>{
    const name = req.cookies.name;
    if(name){
        console.log(name)
        return res.send(name)
    }
    return res.send("no cookies found");
})

app.listen(3000, () => {
    console.log("server running")
})