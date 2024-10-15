import { HttpException, Injectable, Logger } from '@nestjs/common';
import { UsersRepositoryService } from 'src/repositories/user.repository';
import {
  LOGGER_CONTEXT,
  ResponseCode,
  ResponseMessage,
} from 'src/utils/enums/enum';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { decodeToken } from 'src/utils/jwt/token';
import { JwtPayload } from '../auth/dto/auth.dto';
import { EmployeeInformationDto } from './dto/employeeInformation.dto';
import mongoose from 'mongoose';

@Injectable()
export class UsersService {
  constructor(
    // @InjectRedis() private readonly redis: Redis,
    private readonly userRepositoryService: UsersRepositoryService,
  ) {}
  create(createUserDto: CreateUserDto) {
    try {
      return `This action create user`;
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.SERVICE);
      throw error;
    }
  }

  async findAll() {
    try {
      // await this.redis.set('key', 'Redis data!');
      // const redisData = await this.redis.get("key");
      // return redisData;
      return this.userRepositoryService.findAllUsers();
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.SERVICE);
      throw error;
    }
  }

  findOne(id: number) {
    return;
  }

  findByEmail(email: string) {
    try {
      return this.userRepositoryService.findByEmail(email);
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.SERVICE);
      throw new HttpException(error.message, ResponseCode.BAD_REQUEST);
    }
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  async delete(req: any) {
    try {
      const { authorization } = req.headers;
      const user = decodeToken(authorization) as JwtPayload;

      if (!user) {
        throw new HttpException(
          ResponseMessage.BAD_REQUEST,
          ResponseCode.BAD_REQUEST,
        );
      }

      const checkUserInDB = await this.userRepositoryService.findUser({
        _id: user._id,
      });

      if (!checkUserInDB) {
        throw new HttpException(
          ResponseMessage.CONTENT_NOT_FOUND,
          ResponseCode.BAD_REQUEST,
        );
      }

      return await this.userRepositoryService.deleteUser(user._id);
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.SERVICE);
      throw new HttpException(error.message, ResponseCode.BAD_REQUEST);
    }
  }
}
