
// ייבוא הפונקציה getBook מהקובץ book.service.js
//ייבוא המחלקה Book מהקובץ book.model.js
const { Book } = require("./models/book.model.js");
const { addBook } = require("./services/book.service.js");

console.log(Book);
addBook(new Book(2, "booking", "afraid"));