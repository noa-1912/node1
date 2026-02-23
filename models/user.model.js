module.exports.User = class User{
    tz;
    userName;
    typeLikeBook;
    isStatus;

    constructor(tz, userName, typeLikeBook){
        this.tz = tz;
        this.userName = userName;
        this.typeLikeBook = typeLikeBook;
        this.isStatus = false;
    }

}