import { HttpException, Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateOtpDto } from 'src/modules/otp/dto/create-otp.dto';
import { Otp } from 'src/modules/otp/entities/otp.entity'; // Use your updated entity
import { LOGGER_CONTEXT, OtpStatus, ResponseCode } from 'src/utils/enums/enum';

@Injectable()
export class OtpsRepositoryService {
  constructor(
    @InjectRepository(Otp) private readonly otpRepository: Repository<Otp>, // Use Repository for Otp entity
  ) {}

  async create(createOtpDto: CreateOtpDto) {
    try {
      const otp = this.otpRepository.create(createOtpDto); // Create an instance
      return await this.otpRepository.save(otp); // Save it to the database
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.REPOSITORY);
      throw new HttpException(error.message, ResponseCode.BAD_REQUEST);
    }
  }

  async findAll() {
    try {
      return await this.otpRepository.find(); // Retrieve all OTPs
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.REPOSITORY);
      throw new HttpException(error.message, ResponseCode.BAD_REQUEST);
    }
  }

  async getOtp(userId: string, code: number) {
    try {
      const otp = await this.otpRepository.find({
        where: { user: { id: userId }, code },
        order: { expiry: 'DESC' },
        take: 1,
      });
      return otp[0];
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.REPOSITORY);
      throw new HttpException(error.message, ResponseCode.BAD_REQUEST);
    }
  }

  async updateOtp(id: string, status: string) {
    try {
      await this.otpRepository.update({ id }, { status }); // Update the OTP status
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.REPOSITORY);
      throw new HttpException(error.message, ResponseCode.BAD_REQUEST);
    }
  }

  async expireOtps(userId: string, status: string) {
    try {
      await this.otpRepository.update(
        { user: { id: userId }, status: OtpStatus.UNUSED },
        { status },
      );
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.REPOSITORY);
      throw new HttpException(error.message, ResponseCode.BAD_REQUEST);
    }
  }
}
