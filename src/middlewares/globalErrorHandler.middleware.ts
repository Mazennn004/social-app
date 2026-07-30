import { NextFunction, Request, Response } from "express"
import { AppHttpError } from "../common/index"
import { envConfig } from "../config/index"


const globalErrorEHandler=(err:any,req:Request,res:Response,next:NextFunction)=>{

    return res.status(err.statusCode || 500).json({
     status:"fail",
     message:err.message || "something went wrong",
     code:err.code || "INTERNAL_SERVER_ERR",
     details:err.details || null,
     stack:envConfig.app.env==="dev" ? err.stack : null
    })
 
}
export default globalErrorEHandler