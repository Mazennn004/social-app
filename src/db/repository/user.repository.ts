import { BaseRepository } from "./base.repository";
import { IUser } from "../../common";
import userModel from "../models/user.model";



class UserRepository extends BaseRepository<IUser>{
    constructor(){
        super(userModel);
    }
}

export default UserRepository