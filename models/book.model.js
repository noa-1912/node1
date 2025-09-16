//ייצוא המחלקה לשימוש בקשבצים אחרים
module.exports.Book = class Book{
    id;
    name;
    category;
    status;

    constructor(id, name, kategory){
        this.id = id;
        this.name = name;
        this.category = kategory;
        this.status = false;
    }
}

