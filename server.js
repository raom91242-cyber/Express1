const http = require('http');

const express = require('express');

const app = express();

app.use((req, res, next) => {
    console.log("Middleware Output 1");
    res.send("<h1>Hello My Kind of World</h1>");
})

app.listen(3000, () => {
    console.log("Server is up and running on port 3000! Ready to handle requests.")
});