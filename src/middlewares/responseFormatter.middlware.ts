import { NextFunction, Request, Response } from "express";


const resposneFormatter=(handler: any)=>{

    return async (req:Request,res:Response,next:NextFunction)=>{
      const result =await  handler(req,res,next);
      if (res.headersSent) return;
      return res.status( result.statusCode || 200).json({
        status:"success",
        message:result.message || "Request completed successfully",
        data:result.data,
        
      })
    }

}
export default resposneFormatter