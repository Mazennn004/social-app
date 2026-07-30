import mongoose from "mongoose";
import { BadRequestException, FileService } from "../../common";
import { UserRepository } from "../../db";

class UserService {
  constructor(
    private fileService: FileService = new FileService(),
    private userRepo: UserRepository = new UserRepository(),
  ) {}

  async uploadProfilePic(file: Express.Multer.File, userId: string) {
    if (!file || !userId)
      throw new BadRequestException("file or userId not found");
    const key = `social/user/${userId}/profile/${file.filename}`;
    const s3Result = await this.fileService.uploadFile(file, key);
    const updated = await this.userRepo.findByIdAndUpdateDocument(
      new mongoose.Types.ObjectId(userId),
      {
        profilephoto: s3Result.url,
      },
      { returnDocument: "after", fields: { profilephoto: 1, _id: 0 } },
    );
    return {photo:updated?.profilephoto,key:key}
  }

  async getUserProfile(userId: string) {
    if (!userId) throw new BadRequestException("userId not found");
    const user = await this.userRepo.findDocumentById(
      new mongoose.Types.ObjectId(userId),
      {
        password: 0,
        role: 0,
        isEmailVerified: 0,
        otps: 0,
        status: 0,
        googleId: 0,
      },
    );
    return user;
  }

  async renewExpiredUrl(keys: string[]) {
    if (keys.length === 0) throw new BadRequestException("keys not found");
    const updated=await Promise.all(keys.map((key) => this.fileService.renewUrl(key)));
    return updated;
  }

  async getProfilePhoto(userId:string){
    if(!userId)throw new BadRequestException("userId not found");
    const user=await this.userRepo.findDocumentById(new mongoose.Types.ObjectId(userId),{profilephoto:1,_id:0})
    return user?.profilephoto
  }

  async uploadCoverPicture(userId:string,file:Express.Multer.File){
    if(!file || !userId)
      throw new BadRequestException("file or userId not found");
    const key = `social/user/${userId}/cover/${file.filename}`;
    const s3Result = await this.fileService.uploadFile(file, key);
    const updated = await this.userRepo.findByIdAndUpdateDocument(
      new mongoose.Types.ObjectId(userId),
      {
        coverphoto: s3Result.url,
      },
      { returnDocument: "after", fields: { coverphoto: 1, _id: 0 } },
    );
    return {photo:updated?.coverphoto,key:key}
  }
}

export default new UserService();
