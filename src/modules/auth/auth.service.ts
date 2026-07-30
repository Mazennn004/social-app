import { UserRepository } from "../../db";
import { ILogin, ISignUp, IVerifyEmail } from "../../validators";
import {
  AppHttpError,
  BadRequestException,
  CHANNELS,
  ConflictException,
  EmailService,
  IUser,
  SecurityService,
  TokenService,
} from "../../common";
import { envConfig } from "../../config";

class AuthService {
  constructor(
    private userRepo: UserRepository = new UserRepository(),
    private securityService = new SecurityService(),
    private tokenService = new TokenService(),
    private emailService = new EmailService(),
  ) {
    this.emailService.emailEvents.on(
      "email_verification_sent",
      async (email: string, subject: string, otp: string) => {
        this.emailService.sendEmailVerification(email, subject, otp);
      },
    );
  }
  async signUp(body: ISignUp) {
    if (!body)
      throw new BadRequestException(
        "no body provided",
        "VALIDATION_ERROR",
        400,
      );
    const { email, username, password, phone, name } = body;
    const isUserExists = await this.userRepo.findOneDocument({
      $or: [{ email }, { username }],
    });
    if (isUserExists) throw new ConflictException("user already exists");
    const registeredUser = await this.userRepo.createDocument({
      email,
      password,
      username,
      phone,
      name,
    });
    if (!registeredUser)
      throw new AppHttpError("failed to register user", 500, "SERVER_ERROR");
    //send verification email
    const otp = this.emailService.generateOTP();
    const userWithOtp = await this.userRepo.findByIdAndUpdateDocument(
      registeredUser._id!,
      {
        otps: {
          code: otp,
          expiresAt: Date.now() + 10 * 60 * 1000,
          channel: CHANNELS.email,
        },
      },
    );
    this.emailService.emailEvents.emit(
      "email_verification_sent",
      email,
      "Verification Code",
      otp,
    );

    return { message: "Account Created Successfully" };
  }
  async verifyEmail(body: IVerifyEmail) {
    if (!body)
      throw new BadRequestException(
        "no body provided",
        "VALIDATION_ERROR",
        400,
      );
    const { email, otp: userOTP } = body;
    const user = await this.userRepo.findOneDocument({ email });
    if (!user) throw new BadRequestException("user not found");
    if (user.isEmailVerified)
      throw new BadRequestException(
        "user already verified",
        "ALREADY_VERIFIED",
        400,
      );
    const userOTPEntry = user.otps?.find((otp) => otp.code == userOTP);
    if (!userOTPEntry) throw new BadRequestException("invalid otp");
    if (userOTPEntry.expiresAt < new Date(Date.now()))
      throw new BadRequestException("otp expired");

    await this.userRepo.findByIdAndUpdateDocument(user._id!, {
      isEmailVerified: true,
      otps: [],
    });

    return { message: "Email verified successfully" };
  }
  async login(body: ILogin) {
    const { email, password } = body;
    const user = await this.userRepo.findOneDocument({ email });
    if (!user) throw new BadRequestException("user not found");
    const isPasswordValid = await this.securityService.compare(
      password,
      user.password,
    );
    if (!isPasswordValid) throw new BadRequestException("invalid password");
    const { accessToken, refreshToken } = this.tokenService.generateTokens({
      email,
      id: user._id!,
      role: user.role!,
      name: user.username!,
    });
    return { accessToken, refreshToken };
  }
}

export default new AuthService();
