import { HttpException, Injectable, Logger } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { CreateOtpDto } from "src/modules/otp/dto/create-otp.dto";
import { Otps } from "src/modules/otp/entities/otp.entity";
import { LOGGER_CONTEXT, OtpStatus, ResponseCode } from "src/utils/enums/enum";

@Injectable()
export class OtpsRepositoryService {
    constructor(
        @InjectModel('Otps') private readonly otpModel: Model<Otps>
    ) { }

    async create(createOtpDto: CreateOtpDto) {
        try {
            return this.otpModel.create(createOtpDto);
        } catch (error) {
            Logger.error(error, LOGGER_CONTEXT.REPOSITORY)
            throw new HttpException(error.message, ResponseCode.BAD_REQUEST)
        }
    }

    async findAll() {
        try {
            return this.otpModel.find();
        } catch (error) {
            Logger.error(error, LOGGER_CONTEXT.REPOSITORY)
            throw new HttpException(error.message, ResponseCode.BAD_REQUEST)
        }
    }

    async getOtp(userId: string, code: number) {
        try {
            // const otp = await this.otpModel.findOne({ userId, code }).sort();
            const otp = await  this.otpModel.find({ userId, code }).sort({ expiry: -1 }).limit(1);
            return otp[0]
        } catch (error) {
            Logger.error(error, LOGGER_CONTEXT.REPOSITORY)
            throw new HttpException(error.message, ResponseCode.BAD_REQUEST)
        }
    }

    async updateOtp(id: string, status: string) {
        try {
            await this.otpModel.updateOne({ id }, { status });
            return
        } catch (error) {
            Logger.error(error, LOGGER_CONTEXT.REPOSITORY)
            throw new HttpException(error.message, ResponseCode.BAD_REQUEST)
        }
    }

    async expireOtps(userId: string, status: string) {
        try {
            await this.otpModel.updateMany({ userId, status: OtpStatus.UNUSED }, { status });
            return
        } catch (error) {
            Logger.error(error, LOGGER_CONTEXT.REPOSITORY)
            throw new HttpException(error.message, ResponseCode.BAD_REQUEST)
        }
    }

}