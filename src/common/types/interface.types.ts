import mongoose from "mongoose";
import { PROVIDERS, GENDER, STATUS, SYSTEM_ROLES, CHANNELS, POST_VISIBILITY } from "./enum.types";
import { JwtPayload } from "jsonwebtoken";
import { Request } from "express";

export interface IUser{
    _id?:mongoose.Types.ObjectId | undefined
    name:string;
    email:string;
    password:string;
    username:string
    provider?:PROVIDERS
    status?:STATUS
    isEmailVerified?:boolean 
    googleId?:string
    gender?:GENDER
    birthDate?:Date
    role?:SYSTEM_ROLES
    phone:string
    otps?:Array<{code:string,expiresAt:Date | number,channel:CHANNELS}>
    profilephoto?:string,
    coverphoto?:string,
    bio?:string,
    location?:string,
    website?:string,
    deviceToken?:string
}

export interface IUserPayload extends JwtPayload{
    id:mongoose.Types.ObjectId;
    email:string;
    name:string;
    role:SYSTEM_ROLES;
}

export interface IAuth extends Request{
    user:IUser
}

export interface IMediaItem {
    url: string;
    key: string;
    type: "image" | "video";
}

export interface IPost {
    _id?: mongoose.Types.ObjectId;
    author: mongoose.Types.ObjectId;
    content: string;
    media?: IMediaItem[];
    likes?: mongoose.Types.ObjectId[];
    tags?: string[];
    visibility?: POST_VISIBILITY;
    isDeleted?: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface IComment {
    _id?: mongoose.Types.ObjectId;
    author: mongoose.Types.ObjectId;
    post: mongoose.Types.ObjectId;
    content: string;
    likes?: mongoose.Types.ObjectId[];
    isDeleted?: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}
