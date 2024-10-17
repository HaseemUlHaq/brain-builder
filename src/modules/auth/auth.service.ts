import {
  HttpException,
  Injectable,
  Logger,
  NotAcceptableException,
} from '@nestjs/common';
import { UsersRepositoryService } from 'src/repositories/user.repository';
import { decodeToken, generateToken } from 'src/utils/jwt/token';
import { CreateUserDto } from '../users/dto/create-user.dto';
import { JwtPayload, LoginAuthDto, SignupAuthDto } from './dto/auth.dto';
import * as bcrypt from 'bcrypt';
import {
  ErrorMessage,
  LOGGER_CONTEXT,
  OtpStatus,
  ResponseCode,
  ResponseMessage,
} from 'src/utils/enums/enum';
import { OAuth2Client } from 'google-auth-library';
import { generateOtp } from 'src/utils/otp/generate.otp';
import { OtpService } from '../otp/otp.service';
import { sendEmail } from 'src/utils/mails/mails.service';
@Injectable()
export class AuthService {
  constructor(
    private readonly userRepo: UsersRepositoryService,
    private readonly client: OAuth2Client,
    private readonly otpService: OtpService,
  ) {
    this.client = new OAuth2Client(process.env.GOOGLE_API_KEY);
  }

  async validateUser(email: string, password: string): Promise<any> {
    const user = await this.userRepo.findByEmail(email);
    if (!user) return null;
    const passwordValid = password === user.password;
    if (!user) {
      throw new NotAcceptableException(ErrorMessage.USER_NOT_FOUND);
    }
    if (user && passwordValid) {
      return true;
    }
    return null;
  }

  async signup(signupAuthDto: SignupAuthDto) {
    try {
      const user = await this.userRepo.findUser({
        email: signupAuthDto.email,
      });

      if (user && user.isVerified) {
        throw new HttpException(
          ErrorMessage.USER_EXISTS,
          ResponseCode.BAD_REQUEST,
        );
      }

      if (user && !user.isVerified) {
        throw new HttpException(
          ErrorMessage.EMAIL_NOT_VERIFIED,
          ResponseCode.BAD_REQUEST,
        );
      }

      const userResult = await this.userRepo.createUser(signupAuthDto);
      const otp = generateOtp();
      const otpData = {
        code: otp.code,
        expiry: otp.expires.toString(),
        userId: userResult.id,
      };
      const createdOtp = await this.otpService.create(otpData);
      const mailData = {
        msg: 'Email Verification',
        html: `Hi, please use the following otp for verification : ${createdOtp.code} `,
      };
      const result = await sendEmail(userResult.email, mailData);
      // await this.attactFreePlan(userResult._id);
      return;
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.SERVICE);
      throw new HttpException(error.message, ResponseCode.BAD_REQUEST);
    }
  }

  async socialAuthentication(signupAuthDto: CreateUserDto) {
    try {
      if (signupAuthDto.provider === 'google') {
        let googleUser: any;
        try {
          googleUser = await this.client.verifyIdToken({
            idToken: signupAuthDto.token,
            audience: process.env.GOOGLE_API_KEY,
          });
        } catch (error) {
          console.log(error);
          throw new HttpException(
            ErrorMessage.GOOGLE_PROVIDER_ISSUE,
            ResponseCode.BAD_REQUEST,
          );
        }
        const { payload } = googleUser.getAttributes();
        const dbUser = await this.userRepo.findByProviderId(
          signupAuthDto.providerId,
        );
        if (dbUser) {
          if (dbUser.email == payload.email) {
            return generateToken(dbUser);
          } else {
            throw new HttpException(
              ErrorMessage.INVALID_CREDIENTIALS,
              ResponseCode.BAD_REQUEST,
            );
          }
        }
        if (!googleUser) {
          throw new HttpException(
            ErrorMessage.INVALID_CREDIENTIALS,
            ResponseCode.BAD_REQUEST,
          );
        }

        const user = await this.userRepo.findByEmail(payload.email);

        if (user) {
          throw new HttpException(
            ErrorMessage.USER_EXISTS,
            ResponseCode.BAD_REQUEST,
          );
        }

        let userObj = {
          name: payload.name,
          email: payload.email,
          provider: signupAuthDto.provider,
          providerId: signupAuthDto.providerId,
          isVerified: true,
        };
        const userResult = await this.userRepo.createUser(userObj);
        const token = generateToken(userResult);
        return token;
      } else {
        throw new HttpException(
          ResponseMessage.BAD_REQUEST,
          ResponseCode.BAD_REQUEST,
        );
      }
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.SERVICE);
      throw new HttpException(error, ResponseCode.BAD_REQUEST);
    }
  }

  async login(loginAuthDto: LoginAuthDto) {
    try {
      let userDummyResponse = {
        userId: 1,
        organizationId: 1,
        email: loginAuthDto.email,
      };
      let token = generateToken({
        ...userDummyResponse,
      });
      return {
        token,
        user: { ...userDummyResponse },
      };
      const user = await this.userRepo.findUser({
        email: loginAuthDto.email,
      });
      if (user) {
        // if (user.providerId) {
        //   throw new HttpException(
        //     ErrorMessage.SOCIAL_LOGIN,
        //     ResponseCode.BAD_REQUEST,
        //   );
        // }
        if (!user.isVerified) {
          throw new HttpException(
            ErrorMessage.EMAIL_NOT_VERIFIED,
            ResponseCode.BAD_REQUEST,
          );
        }
        const isSame = await bcrypt.compare(
          loginAuthDto.password,
          user.password,
        );
        if (isSame) {
          let token = generateToken(user);
          return {
            token,
            user: {
              _id: user.id,
              name: user.name,
              email: user.email,
            },
          };
        } else {
          throw new HttpException(
            ErrorMessage.INVALID_CREDIENTIALS,
            ResponseCode.BAD_REQUEST,
          );
        }
      } else {
        throw new HttpException(
          ErrorMessage.INVALID_CREDIENTIALS,
          ResponseCode.BAD_REQUEST,
        );
      }
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.SERVICE);
      throw new HttpException(error.message, ResponseCode.BAD_REQUEST);
    }
  }

  async forgotPassword(email: string) {
    try {
      const dbUser = await this.userRepo.findUser({ email });
      if (!dbUser) {
        throw new HttpException(
          ErrorMessage.EMAIL_NOT_FOUND,
          ResponseCode.BAD_REQUEST,
        );
      }

      const otp = generateOtp();
      const otpData = {
        code: otp.code,
        expiry: otp.expires,
        userId: dbUser.id,
        status: OtpStatus.UNUSED,
        flag: 'RESET_PASSWORD',
      };
      await this.otpService.expireOtps(dbUser.id, OtpStatus.CONSUMED);
      const createdOtp = await this.otpService.create(otpData);
      const mailData = {
        msg: 'Reset Password Verification',
        html: `Hi, please use the following otp for verification : ${createdOtp.code} `,
      };
      const result = await sendEmail(email, mailData);
      console.log(result);
      return;
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.SERVICE);
      throw new HttpException(error.message, ResponseCode.BAD_REQUEST);
    }
  }

  async resetPassword(req: any, newPassword: string) {
    try {
      const { authorization } = req.headers;
      const user = decodeToken(authorization) as JwtPayload;
      const hashPassword = await bcrypt.hash(newPassword, 10);
      console.log(user._id, user.id, hashPassword);
      await this.userRepo.updateUserPassword(user._id, hashPassword);
      return;
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.SERVICE);
      throw new HttpException(error.message, ResponseCode.BAD_REQUEST);
    }
  }

  async generateOtp(email: string) {
    try {
      let concernedUser = await this.userRepo.findUser({ email });
      if (!concernedUser) {
        concernedUser = await this.userRepo.createUser({
          email,
        });
      }

      const otp = generateOtp();
      const otpData = {
        code: otp.code,
        expiry: otp.expires,
        userId: concernedUser.id,
        status: OtpStatus.UNUSED,
        flag: 'SSO_LOGIN',
      };
      await this.otpService.expireOtps(concernedUser.id, OtpStatus.CONSUMED);
      const createdOtp = await this.otpService.create(otpData);

      if (!process.env.DEFAULT_OTP) {
        const mailData = {
          msg: 'SSO Verification',
          html: `Hi, please use the following otp for verification : ${createdOtp.code} `,
        };
        await sendEmail(email, mailData);
      }

      return;
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.SERVICE);
      throw new HttpException(error.message, ResponseCode.BAD_REQUEST);
    }
  }
}
