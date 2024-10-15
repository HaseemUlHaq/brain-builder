import {
  Controller,
  Post,
  Body,
  Patch,
  HttpException,
  UseGuards,
  Res,
  Req,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { AuthGuard } from 'src/utils/config/auth.guard';
import {
  LOGGER_CONTEXT,
  ResponseCode,
  ResponseMessage,
} from 'src/utils/enums/enum';
import { CreateUserDto } from '../users/dto/create-user.dto';
import { AuthService } from './auth.service';
import {
  ForgotAuthDto,
  GenerateOtpDto,
  LoginAuthDto,
  ResetAuthDto,
  SignupAuthDto,
} from './dto/auth.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('socialAuth')
  async socialAuth(@Body() createAuthDto: CreateUserDto) {
    try {
      const token = await this.authService.socialAuthentication(createAuthDto);
      return {
        status: ResponseCode.CREATED_SUCCESSFULLY,
        token,
        message: ResponseMessage.CREATED_SUCCESSFULLY,
      };
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.CONTROLLER);
      throw new HttpException(error.message, ResponseCode.BAD_REQUEST);
    }
  }

  @Post('signup')
  async signup(@Body() signupAuthDto: SignupAuthDto, @Res() res: Response) {
    try {
      await this.authService.signup(signupAuthDto);
      return res.status(ResponseCode.CREATED_SUCCESSFULLY).json({
        status: ResponseCode.CREATED_SUCCESSFULLY,
        message: ResponseMessage.CREATED_SUCCESSFULLY,
      });
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.CONTROLLER);
      throw new HttpException(error.message, ResponseCode.BAD_REQUEST);
    }
  }

  @Post('login')
  async login(@Body() loginAuthDto: LoginAuthDto) {
    try {
      const result = await this.authService.login(loginAuthDto);
      return {
        message: ResponseMessage.LOGIN_SUCCESS,
        data: { token: result.token, user: result.user },
        status: ResponseCode.SUCCESS,
      };
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.CONTROLLER);
      throw new HttpException(error.message, ResponseCode.BAD_REQUEST);
    }
  }

  @Post('forgotPassword')
  async forgotPassword(
    @Body() forgotAuthDto: ForgotAuthDto,
    @Res() res: Response,
  ) {
    try {
      await this.authService.forgotPassword(forgotAuthDto.email);
      return res.status(ResponseCode.SUCCESS).json({
        status: ResponseCode.SUCCESS,
        message: ResponseMessage.FORGOT_PASS_OTP,
      });
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.CONTROLLER);
      throw new HttpException(error.message, ResponseCode.BAD_REQUEST);
    }
  }

  @UseGuards(AuthGuard)
  @Patch('resetPassword')
  async resetPassword(
    @Body() resetAuthDto: ResetAuthDto,
    @Res() res: Response,
    @Req() req: Request,
  ) {
    try {
      await this.authService.resetPassword(req, resetAuthDto.newPassword);
      return res.status(ResponseCode.SUCCESS).json({
        status: ResponseCode.SUCCESS,
        message: ResponseMessage.PASSWORD_UPDATED,
      });
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.CONTROLLER);
      throw new HttpException(error.message, ResponseCode.BAD_REQUEST);
    }
  }

  @Post('generateOtp')
  async generateOtp(
    @Body() generateOtpDto: GenerateOtpDto,
    @Res() res: Response,
  ) {
    try {
      await this.authService.generateOtp(generateOtpDto.email);
      return res.status(ResponseCode.SUCCESS).json({
        status: ResponseCode.SUCCESS,
        message: ResponseMessage.OTP_CREATED,
      });
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.CONTROLLER);
      throw new HttpException(error.message, ResponseCode.BAD_REQUEST);
    }
  }
}
