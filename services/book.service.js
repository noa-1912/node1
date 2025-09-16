const {Book} = require("../models/book.model");

//מערך ספרים
const arrBooks = [
    new Book(1, "nameBook", "funny")
]


//הוספת ספר למערך
module.exports.addBook = (book) => {
    arrBooks.push(book);
    console.log('array:',arrBooks);
    
}




