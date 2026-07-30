import crypto from "crypto";
import argon2 from "argon2";
import { envConfig } from "../../config";
class SecurityService {
  private key = envConfig.encryption.key;
  private ivLength = parseInt(envConfig.encryption.iv_length);
  encrypt = (plaintext: string) => {
    const iv = crypto.randomBytes(this.ivLength);
    const cipher = crypto.createCipheriv(
      "aes-256-cbc",
      Buffer.from(this.key, "hex"),
      iv,
    );
    let encrypted = cipher.update(plaintext, "utf-8", "hex");
    encrypted = encrypted + cipher.final("hex");
    return `${iv.toString("hex")}:${encrypted}`;
  };

  decrypt(cipher: string){
    const [iv, encryptedData] = cipher.split(":");
    const bufferedIv = Buffer.from(iv, "hex");
    const decipher = crypto.createDecipheriv(
      "aes-256-cbc",
      Buffer.from(this.key, "hex"),
      bufferedIv,
    );
    let decrypted = decipher.update(encryptedData, "hex", "utf-8");
    decrypted = decrypted + decipher.final("utf-8");
    return decrypted;
  };

  async hash  (password: string)  {
    return await argon2.hash(password);
  };

  async compare  (password: string, hashedPassword: string)  {
    return await argon2.verify(hashedPassword, password);
  };
}


export default  SecurityService


