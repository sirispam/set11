
// LIBRARY BOOK MANAGEMENT SYSTEM

// IMPORT MODULES
const fs = require("fs");
const http = require("http");
const url = require("url");
const EventEmitter = require("events");
const express = require("express");
const mongoose = require("mongoose");

const app = express();


// 1. FS MODULE - DAILY REPORT

fs.writeFileSync(
    "daily-report.txt",
    "Daily Library Report\nBook Issued Successfully\n"
);

console.log("Daily Report Created");


// 2. BLOCKING OPERATION

console.log("Blocking Started");

const data = fs.readFileSync("daily-report.txt", "utf8");

console.log(data);

console.log("Blocking Completed");


// 3. NON-BLOCKING OPERATION

console.log("Non-blocking Started");

fs.readFile("daily-report.txt", "utf8", (err, data) => {

    if (err) {
        console.log(err);
    } else {
        console.log("Non-blocking File Data:");
        console.log(data);
    }

});

console.log("Non-blocking Completed");


// 4. HTTP SERVER AND URL MODULE

const server = http.createServer((req, res) => {

    const parsedUrl = url.parse(req.url, true);

    if (parsedUrl.pathname === "/status") {

        res.end("Library Server is Running");

    }

    else if (parsedUrl.pathname === "/search") {

        const title = parsedUrl.query.title;

        res.end("Searching Book: " + title);

    }

    else {

        res.end("Page Not Found");

    }

});

server.listen(3000, () => {
    console.log("HTTP Server running on port 3000");
});


// 5. EVENT EMITTER

const event = new EventEmitter();

event.on("Book Issued", () => {
    console.log("Book Issued Event Triggered");
});

event.emit("Book Issued");


// 6. CALLBACK FUNCTION

function getLoanHistory(callback) {

    const history = [
        "Java Book issued to Rahul",
        "Python Book issued to Priya"
    ];

    callback(history);

}

getLoanHistory((data) => {

    console.log("Book Loan History:");

    data.forEach((book) => {
        console.log(book);
    });

});


// 7. EXPRESS MIDDLEWARE

app.use(express.json());

app.use((req, res, next) => {

    console.log(req.method, req.url);

    next();

});


// 8. MONGODB CONNECTION

mongoose.connect("mongodb://127.0.0.1:27017/LibraryDB")

.then(() => {
    console.log("MongoDB Connected Successfully");
})

.catch((err) => {
    console.log(err);
});


// 9. BOOK SCHEMA

const bookSchema = new mongoose.Schema({

    title: String,
    author: String,
    price: Number

});


// 10. BOOK MODEL

const Book = mongoose.model("Book", bookSchema);


// 11. GET - READ ALL BOOKS

app.get("/books", async (req, res) => {

    const books = await Book.find();

    res.json(books);

});


// 12. POST - ADD BOOK

app.post("/books/add", async (req, res) => {

    const book = new Book({

        title: req.body.title,
        author: req.body.author,
        price: req.body.price

    });

    await book.save();

    res.json({
        message: "Book Added Successfully",
        book: book
    });

});


// 13. PUT - UPDATE BOOK

app.put("/books/:id", async (req, res) => {

    const book = await Book.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    if (!book) {
        return res.status(404).json({
            message: "Book Not Found"
        });
    }

    res.json({
        message: "Book Updated Successfully",
        book: book
    });

});


// 14. DELETE - DELETE BOOK

app.delete("/books/:id", async (req, res) => {

    const book = await Book.findByIdAndDelete(req.params.id);

    if (!book) {
        return res.status(404).json({
            message: "Book Not Found"
        });
    }

    res.json({
        message: "Book Deleted Successfully"
    });

});


// 15. EXPRESS SERVER

app.listen(4000, () => {

    console.log("Express Server running on port 4000");

});
