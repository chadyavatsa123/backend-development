import mongoose from "mongoose";
import {DB_NAME} from "../constants.js";


const  connectDB =async()=>{
    try{
        //after connecting to the database using mongoose whatever will be the response comming store it in variable
      const connectionInstance=await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
      //connect with which database mentioned
      console.log(`\n MongoDB connected !! DB Host: ${connectionInstance.connection.host}`)

    }
    catch(error){
        console.log("MONGODB connection failed",error);
        process.exit(1)
    }
}
export default connectDB