import mongoose from "mongoose"
import { envConfig } from "../config"



const connectToDB=async()=>{
    try{
    await mongoose.connect(envConfig.database.uri)
    console.log("database connected successfully")
    }
    catch(err){
        console.error(`failed to connect to database ${err}`)
    }
}
export default connectToDB