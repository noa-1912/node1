
// ייבוא הפונקציה getBook מהקובץ book.service.js
//ייבוא המחלקה Book מהקובץ book.model.js
const { Book } = require("./models/book.model.js");
const { addBook } = require("./services/book.service.js");
//ייבוא הפונקציה getBookById מהקובץ book.service.js
const { getBookById } = require("./services/book.service.js");
//ייבוא פונקציית הדפסה
const{print}=require("./services/book.service.js");
//ייבוא פונקצית מחיקה
const{deleteBookById}=require("./services/book.service.js");
//ייבוא פוקציה עדכון
const{uppdateBook}=require("./services/book.service.js");   

console.log(Book);
addBook(new Book(2, "booking", "afraid"));
console.log("your book:");

console.log(getBookById(1));

//הדפסת כל הספרים
print();

//מחיקת ספר לפי מזהה id
deleteBookById(1);
console.log("after delete:");
print();

//עדכון ספר אם הוא בהשאלה
uppdateBook(2, true);
console.log("after uppdate:");
print();