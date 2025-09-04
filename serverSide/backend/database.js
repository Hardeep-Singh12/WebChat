let mongo = require("mongoose")

let dataBase = async () => {
try {
    await mongo.connect(process.env.MONGO_URI)
    console.log("db is connceted!");
    
  
} catch (error) {
  console.log("there is an error in connceting the db",  error);
  
}

}
module.exports=dataBase