const { Book } = require("../models/book.model");

//מערך ספרים
let arrBooks = [
    new Book(1, "nameBook", "funny")
]


//הוספת ספר למערך
module.exports.addBook = (book) => {
    arrBooks.push(book);
    console.log('array:', arrBooks);

}

//החזרת ספר לפי מזהה id
module.exports.getBookById = (id) => {
    return arrBooks.find(book => book.id === id);
}

//הדפסת כל הספרים
module.exports.print = () => {
    console.log(arrBooks);
}

//מחיקת ספר לפי מזהה id
module.exports.deleteBookById = (id) => {
    arrBooks = arrBooks.filter(book => book.id !== id);
}



