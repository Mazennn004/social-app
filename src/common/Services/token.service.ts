import jwt, {
  DecodeOptions,
  PrivateKey,
  PublicKey,
  Secret,
} from "jsonwebtoken";
import { BadRequestException, IUserPayload, NotFoundException } from "../../common";
import { StringValue } from "ms";
import { UserRepository } from "../../db";
import { envConfig } from "../../config";
import { SYSTEM_ROLES } from "../types/enum.types";

class TokenService {
  constructor(private userRepo: UserRepository = new UserRepository()) {}
  generateToken(
    payload: string | Buffer | object,
    key: Secret | PrivateKey,
    expiry: StringValue | number,
  ) {
    return jwt.sign(payload, key, {
      expiresIn: expiry,
      jwtid: `${Date.now()}`,
    });
  }
  verifyToken(token: string, key: Secret | PublicKey): IUserPayload {
    try {
      return jwt.verify(token, key) as IUserPayload;
    } catch (err: any) {
      throw new BadRequestException(err?.message || "invalid token");
    }
  }
  decodeToken(
    token: string,
    options?: DecodeOptions,
  ): IUserPayload | null | string {
    return jwt.decode(token, options) as IUserPayload | null | string;
  }
  generateTokens(payload: IUserPayload) {
    const accessKey =
      payload.role === SYSTEM_ROLES.ADMIN
        ? envConfig.jwt.access_token_admin
        : envConfig.jwt.access_token_user;
    const refreshKey =
      payload.role === SYSTEM_ROLES.ADMIN
        ? envConfig.jwt.refresh_token_admin
        : envConfig.jwt.refresh_token_user;
    const accessToken = this.generateToken(
      payload,
      accessKey,
      envConfig.jwt.access_expiry as StringValue,
    );
    const refreshToken = this.generateToken(
      payload,
      refreshKey,
      envConfig.jwt.refresh_expiry as StringValue,
    );
    return { accessToken, refreshToken };
  }

  detectSignatureKey(token: string): Secret | PublicKey {
    const decoded = this.decodeToken(token);
    if (!decoded) throw new BadRequestException("invalid token");
    if (typeof decoded === "string")
      throw new BadRequestException("invalid token");
    switch (decoded.role) {
      case SYSTEM_ROLES.ADMIN:
        return envConfig.jwt.access_token_admin;

      case SYSTEM_ROLES.USER:
        return envConfig.jwt.access_token_user;

      default:
        throw new BadRequestException("invalid token role");
    }
  }

  async authenticateToken(token: string) {
    const key = this.detectSignatureKey(token);
    const payload = this.verifyToken(token, key);
    const user=await this.userRepo.findDocumentById(payload.id)
    if(!user) throw new NotFoundException("user not found")
    return user;
  }
}
export default TokenService;
