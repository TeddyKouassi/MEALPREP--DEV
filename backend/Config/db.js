

const mongoose=require("mongoose")
const connectDB = async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URL);
        console.log("MongoDB connecté avec succès");
    }
    catch(error){
        console.log("Erreur de connexion MongoDB" , error.message);
        process.exit(1);
    }
};

module.exports=connectDB;