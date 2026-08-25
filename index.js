//Ways to import

//CJS(common Javascript, oldest, traditions method for importing)
//const express = require('express');

//ESM

import express from 'express';//import
const app = express()//app instance

const port = 3000; //port number

const students = [
    {id : 1, name : "Israel", age : 20},
    {id : 2,name : "James", age : 21},
    {id : 3,name : "Aisha", age : 18},
    {id : 4, name : "Treasure", age : 21},
    
]

app.get("/students/:name", (req, res) =>{
    const student = students.find(el => el.name);
    if(student){
        res.status(200).json({
            message : "student Found",
            data : student

        })
    } else{
        res.status(404).json({
            message : "students not found"
        })
    }
})
app.get("/students", (request, response) =>{
    response.status(200).json({
        message : "list of students",
        data : students
    })
})


app.get('/home', (request, response) =>{
    response.send("Welcome to The Home page. Ogunsola Israel");
});



/*
Types of HTTP Methods
get method:method used for reading data
post: method used to sending new data into a server
patch: method used to update targeted data in a server
put: used for updating or modifying existing data. this is used a general update
delete: used for deleting data

                Types of message
* 200 Series: Success Message
* 400 series: error caused by usser probably using the sites wrongly
*/

//jsx(react) is javascript embedded in html. 
// basically a combination of both.
//javascript is a javascript
//javascript object is the same as json data. 
//The only difference is that json data is enclosed in 
//quotes and that is the correct way to send data
//to a server. hence the reason why we convert the object to json data

//Express router let you split routes into seperate files

/*
      Error Handling Middleware
EHM has exactly four parameters(err, req, res, next)
err parameter tells express this is an error handler, 
not a regular middleware. it must be defined last
in your midedleware chain
*/

/*

        Synchronous Javascript

By default javascript is synchronous.
i.e, it run each line of code one at a time
*/


/*          Asynchronous javascript

to make an Asynchronous function, you use async/await
async let lines of code to run independently
await put priority on a line of code. 

promise: end result of a function
stages in promise
pending: request that hasn't been fully completed
result: 
reject
*/


//Utility: wrap asyn route handlers to catch errors

const asynHandler = fn => (req, res, next) =>
    Promise.resolve(fn(req, res, next)).catch(next);

app.get("/data", asynHandler(async(req, res) => {
    const data = await fetchFromDatabase();
    res.json(data)
}));

app.use((req, res, next) =>{
    res.status(404).json({
        error: `Route ${req.method} ${req.url} not found`,
    });

});

app.use((err, req, res, next) => {
    console.error(err.stack);
    const status = err.status || 500;
    res.status(status).json({
        error: err.message || "internal Server Error"
    });
});

app.listen(port, () =>{
    console.log(`Server is Running on port ${port}`);
});
