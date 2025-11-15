const express = require("express");
const sqlite3 = require("sqlite3")
const {open} = require("sqlite");
const app = express();
const path = require('path');

const dbPath = path.join(__dirname, "goodreads.db")
let db = null
const initializeDBAndServer = async() => {
    try{
        db = await open({
        filename:dbPath,
        driver : sqlite3.Database
    }
    );

    }catch(e){
        console.log(`DB Error: ${e.message}`)
        process.exit(1)
    }
    
};

app.listen(3000,()=>{
    console.log("Server is running at http://localhost:3000")
});

initializeDBAndServer();

app.get('/books/',async (request,response)=>{
    const getBooksQuery = `select * from book order by book_id`;
    const bookArray = await db.all(getBooksQuery);
    response.send(bookArray);


})