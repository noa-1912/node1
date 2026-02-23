const { User } = require("../models/user.model");

//מערך משתמשים
let arrUsers=[];

module.exports.addUser=(user)=>{
    arrUsers.push(user);
    console.log("array", arrUsers);
}

//החזרת משתמש
module.exports.getUser = (tz)=>{
    return arrUsers.find(User => User.tz==tz);
}

module.exports.print=()=>{
    console.log(arrUsers);
}



module.exports.deleteUser=(tz)=>{
    arrUsers=arrUsers.filter(user=>user.tz!==tz);
}