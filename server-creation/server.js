const express = require('express');

const app = express(); // creating an instance of express

app.get("/", (req, res) => { // defining a route for the root URL
    res.send("Hello World");
});
app.get("/about", (req,res) => {
    res.send("About Page");
})

app.listen(3000); // starting the server on port 3000
console.log('Server is running on port 3000');