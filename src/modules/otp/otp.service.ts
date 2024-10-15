import { HttpException, Injectable, Logger } from '@nestjs/common';
import { OtpsRepositoryService } from 'src/repositories/otps.repository';
import { UsersRepositoryService } from 'src/repositories/user.repository';
import {
  ErrorMessage,
  LOGGER_CONTEXT,
  OtpStatus,
  ResponseCode,
  ResponseMessage,
} from 'src/utils/enums/enum';
import { generateToken } from 'src/utils/jwt/token';
import { sendEmail } from 'src/utils/mails/mails.service';
import { generateOtp } from 'src/utils/otp/generate.otp';
import { CreateOtpDto, resendOTP, verifyOtpDto } from './dto/create-otp.dto';
import { UpdateOtpDto } from './dto/update-otp.dto';
import * as dayjs from 'dayjs';

@Injectable()
export class OtpService {
  constructor(
    private readonly otpRepo: OtpsRepositoryService,
    private readonly userRepo: UsersRepositoryService,
  ) {}

  async create(createOtpDto: CreateOtpDto) {
    try {
      const createdOtp = await this.otpRepo.create(createOtpDto);
      return createdOtp;
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.SERVICE);
      throw new HttpException(
        ResponseMessage.BAD_REQUEST,
        ResponseCode.BAD_REQUEST,
      );
    }
  }

  async verifyOtp(otpObj: verifyOtpDto) {
    try {
      const user = await this.userRepo.findByEmail(otpObj.email);
      if (user) {
        const otp = await this.otpRepo.getOtp(user._id, otpObj.code);
        const currentTime = dayjs().unix();

        if (otp && dayjs(currentTime).isAfter(Number(otp.expiry))) {
          throw new HttpException(
            ErrorMessage.OTP_EXPIRED,
            ResponseCode.BAD_REQUEST,
          );
        }

        if (otp && otp.status === OtpStatus.UNUSED) {
          await this.otpRepo.updateOtp(otp.id, OtpStatus.CONSUMED);
          await this.userRepo.updateUserVerification(user._id, true);
          let token = generateToken(user);
          return {
            token,
            user: {
              _id: user._id,
              name: user.name,
              email: user.email,
              company: user.company,
              isRecruiter: user.isRecruiter,
            },
          };
        } else {
          throw new HttpException(
            ErrorMessage.INVALID_OTP,
            ResponseCode.BAD_REQUEST,
          );
        }
      } else {
        throw new HttpException(
          ErrorMessage.EMAIL_NOT_FOUND,
          ResponseCode.BAD_REQUEST,
        );
      }
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.SERVICE);
      throw new HttpException(error.message, ResponseCode.BAD_REQUEST);
    }
  }

  async resendOtp(otpObj: resendOTP) {
    try {
      const user = await this.userRepo.findByEmail(otpObj.email);
      if (user) {
        const otp = generateOtp();
        const otpData = {
          code: otp.code,
          expiry: otp.expires.toString(),
          userId: user._id,
        };
        await this.expireOtps(user._id, OtpStatus.CONSUMED);
        const createdOtp = await this.otpRepo.create(otpData);
        if (!process.env.DEFAULT_OTP) {
          const mailData = {
            msg: 'Email Verification',
            html: `Hi, please use the following otp for verification : ${createdOtp.code} `,
          };
          await sendEmail(user.email, mailData);
        }
      } else {
        throw new HttpException(
          ResponseMessage.BAD_REQUEST,
          ResponseCode.BAD_REQUEST,
        );
      }
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.SERVICE);
      throw new HttpException(error.message, ResponseCode.BAD_REQUEST);
    }
  }

  async expireOtps(userId: string, status: string) {
    try {
      await this.otpRepo.expireOtps(userId, status);
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.SERVICE);
      throw new HttpException(
        ResponseMessage.BAD_REQUEST,
        ResponseCode.BAD_REQUEST,
      );
    }
  }

  async findAll() {
    return this.otpRepo.findAll();
  }

  findOne(id: number) {
    return `This action returns a #${id} otp`;
  }

  update(id: number, updateOtpDto: UpdateOtpDto) {
    return `This action updates a #${id} otp`;
  }

  remove(id: number) {
    return `This action removes a #${id} otp`;
  }
}
