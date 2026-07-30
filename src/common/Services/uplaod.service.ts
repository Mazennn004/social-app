import { objectStorageClient } from "../Clients";
import { BadRequestException } from "../Error/error-exceptions";
import { AppHttpError } from "../Error/error-format-response";

class FileService extends objectStorageClient {
  async uploadFile(file: Express.Multer.File, key: string) {
    if (!file || !key) throw new BadRequestException("file or key not found");
    if (!file.mimetype || !file.path)
      throw new BadRequestException("file not found");

    await this.putObject(file, key);
    
    return this.renewUrl(key,10000);
  }

  async uploadFiles() {}
  async renewUrl(key: string, expiresIn: number = 3600) {
    const url = await this.signUrl(key, expiresIn);
    return url;
  }
  async deleteFile(key: string) {
    return this.deleteObject(key);
  }
}

export default FileService;
