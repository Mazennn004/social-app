import { NextFunction, Request, Response } from "express";
import { BadRequestException, IAuth, TokenService } from "../common";
import { UserRepository } from "../db";
const tokenService=new TokenService()
const authenticate = async (req: Request , res: Response, next: NextFunction) => {
  const { token } = req.headers;
  if (!token) throw new BadRequestException("provide token in headers");
  const user = await tokenService.authenticateToken(token as string);

  (req as IAuth).user = user;
  next();
};

export default authenticate
