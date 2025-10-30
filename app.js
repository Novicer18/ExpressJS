const express = require("express")

const app = express();
// get post delete and patch

app.get('/home', (req, res)=>{
    res.send("GET request from Sirajudin to the homepage");
    console.log("GET request from Sirajudin to the homepage");
});

app.post('/add', (req, res)=>{
    res.send("POST request from Sirajudin to the add page");
    console.log("POST request from Sirajudin to the add page");
});~

app.delete('/products', (req, res)=>{
    res.send("DELETE request from Sirajudin to the products page");
    console.log("DELETE request from Sirajudin to the products page");
});

app.patch('/patcher', (req, res)=>{
    res.send("PATCH request from Sirajudin to the patcher");
    console.log("PATCH request from Sirajudin to the patcher");
});

app.listen('3000', ()=>{
    console.log("Server is running on port =: 3000");
})