import { NextFunction, Router } from "express";
import { multerrLocal, resposneFormatter ,authenticate} from "../../middlewares";
import { IAuth } from "../../common";
import UserService from "./user.service";


export const userRouter = Router();

userRouter.put(
  "/profile-pic",
  multerrLocal().single("profile"),
  authenticate,
  resposneFormatter(async(req:IAuth, res:Response, next:NextFunction) => {
    const data=await UserService.uploadProfilePic(req.file!,req.user!._id!.toString())
     return {message:"Profile pic uploaded successfully",data}   
  }),
);
userRouter.get("/profile",authenticate,resposneFormatter(async(req:IAuth, res:Response, next:NextFunction) => {
  const data=await UserService.getUserProfile(req.user!._id!.toString())
  return {message:"user profile fetched successfully",data}   
}))

userRouter.get("/renew-expired-url",authenticate,resposneFormatter(async(req:IAuth, res:Response, next:NextFunction) => {
  const data=await UserService.renewExpiredUrl(req.body.keys)
  return {message:"expired url renewed successfully",data}   
}))
userRouter.put("/cover-picture",authenticate,multerrLocal().single("cover"),resposneFormatter(async(req:IAuth, res:Response, next:NextFunction) => {
  const data=await UserService.uploadCoverPicture(req.user!._id!.toString(),req.file!)
  return {message:"cover picture uploaded successfully",data}   
}));
userRouter.post("/save-token",authenticate,resposneFormatter(async(req:IAuth, res:Response, next:NextFunction) => {
  const data=await UserService.saveDeviceToken(req.body.token,req.user!._id!.toString())
  return {message:"device token saved successfully",data}   
}));
userRouter.post("/test-notification",authenticate,resposneFormatter(async(req:IAuth, res:Response, next:NextFunction) => {
  const data=await UserService.testNotification(req.user!._id!.toString())
  return {message:"notification sent successfully",data}   
}));

