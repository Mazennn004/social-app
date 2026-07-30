import { NextFunction, Request, Response, Router } from "express";
import { logInSchema, SignupSchema, verifyEmailSchema } from "../../validators";
import { resposneFormatter, validate } from "../../middlewares";
import { IAuth } from "../../common";
import authService from "./auth.service";



export const authRouter=Router();

authRouter.post("/signup",validate(SignupSchema),resposneFormatter(async (req:IAuth,res:Response,next:NextFunction)=>{
  const data=await authService.signUp(req.body)
  return {data,message:"User registered successfully"}
}))
authRouter.put("/verify-email",validate(verifyEmailSchema),resposneFormatter(async (req:IAuth,res:Response,next:NextFunction)=>{
  const data=await authService.verifyEmail(req.body)
  return {data,message:"Email verified successfully"}
}))

authRouter.post("/login",validate(logInSchema),resposneFormatter(async (req:IAuth,res:Response,next:NextFunction)=>{
  const data=await authService.login(req.body)
  return {data,message:"User logged in successfully"}
}))