
// ייבוא הפונקציה getBook מהקובץ book.service.js
//ייבוא מחלקת USER
const { User } = require("./models/user.model.js");
//ייבוא המחלקה Book 
const { Book } = require("./models/book.model.js");
const { addBook } = require("./services/book.service.js");
//ייבוא הפונקציה getBookById מהקובץ book.service.js
const { getBookById } = require("./services/book.service.js");
//ייבוא פונקציית הדפסה
const { print } = require("./services/book.service.js");
//ייבוא פונקצית מחיקה
const { deleteBookById } = require("./services/book.service.js");
//ייבוא פוקציה עדכון
const { uppdateBook } = require("./services/book.service.js");
const { addUser } = require("./services/user.service.js");
const { getUser } = require("./services/user.service.js");
const { print: printUsers } = require("./services/user.service.js");
const { deleteUser } = require("./services/user.service.js");


const id =Number(process.argv[2]);
const tz =Number(process.argv[3]);


const book = new Book(id, "nameBook", "funny");
const user = new User(tz, "nameUser", "funny");

addBook(book);
addUser(user);

console.log("קוד ספר:", id);
console.log("קוד משתמש:", tz);

let cnt=0;
if(book.category == user.typeLikeBook){
    console.log("הספר מתאים לסוג הספרים שהמשתמש אוהב");  
    cnt++;  
}
if(book.status == false){
    console.log("הספר זמין להשאלה");
        cnt++; 
}
else{
    console.log("ספר לא זמין להשאלה");
    
}

if(user.isStatus == false){
    console.log("אין למשתמש ספר מושאל");
        cnt++; 
}else{
    console.log("יש למשתמש ספר מושאל");
    
}
if(cnt==3){
    book.status=true;
    user.isStatus=true;
    console.log("ספר הושאל בהצלחה");
    
}

// console.log(Book);
// addBook(new Book(2, "booking", "afraid"));
// console.log("your book:");

// console.log(getBookById(1));

// //הדפסת כל הספרים
// print();

// //מחיקת ספר לפי מזהה id
// deleteBookById(1);
// console.log("after delete:");
// print();

// //עדכון ספר אם הוא בהשאלה
// uppdateBook(2, true);
// console.log("after uppdate:");
// print();