import mongoose from "mongoose";

const connectdb=async()=>{
    try{
        mongoose.connect("mongodb://localhost:27017/Scholargaurd")
        console.log("DB connected successfully");
    }
    catch(err){
        console.log("Error in DB connection",err);
    }
}
export default connectdb;