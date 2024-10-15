import { Controller, Get, Post, Body, Patch, Param, Delete, Res, HttpException, Logger } from '@nestjs/common';
import { OtpService } from './otp.service';
import { resendOTP, verifyOtpDto } from './dto/create-otp.dto';
import { UpdateOtpDto } from './dto/update-otp.dto';
import { Response } from 'express';
import { ErrorMessage, LOGGER_CONTEXT, ResponseCode, ResponseMessage } from 'src/utils/enums/enum';

@Controller('otp')
export class OtpController {
  constructor(private readonly otpService: OtpService) { }

  @Post('verifyOtp')
  async create(@Body() verifyOtp: verifyOtpDto, @Res() res: Response) {
    try {
      if (verifyOtp.code.toString().length !== 6) {
        throw new HttpException(ErrorMessage.OTP_LENGTH, ResponseCode.BAD_REQUEST)
      }
      const result = await this.otpService.verifyOtp(verifyOtp);
      return res.status(ResponseCode.SUCCESS).json({
        status: ResponseCode.SUCCESS,
        data: { ...result },
        message: ResponseMessage.SUCCESS
      })

    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.CONTROLLER)
      throw new HttpException(error.message, ResponseCode.BAD_REQUEST)
    }
  }



  @Post('resendOtp')
  async resendOtp(@Body() resendOtp: resendOTP, @Res() res: Response) {
    try {
      await this.otpService.resendOtp(resendOtp);
      return res.status(ResponseCode.SUCCESS).json({
        status: ResponseCode.SUCCESS,
        message: ResponseMessage.RESEND_OTP
      })

    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.CONTROLLER)
      throw new HttpException(error.message, ResponseCode.BAD_REQUEST)
    }
  }


  @Get()
  async findAll() {
    try {
      return this.otpService.findAll();
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.CONTROLLER)

      throw new HttpException(error.message, ResponseCode.BAD_REQUEST)

    }
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.otpService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateOtpDto: UpdateOtpDto) {
    return this.otpService.update(+id, updateOtpDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.otpService.remove(+id);
  }
}
