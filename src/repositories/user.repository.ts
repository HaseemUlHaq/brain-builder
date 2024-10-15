import { HttpException, Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Users, UsersType } from 'src/modules/users/entities/user.entity';
import { LOGGER_CONTEXT, ResponseCode } from 'src/utils/enums/enum';

@Injectable()
export class UsersRepositoryService {
  constructor(@InjectModel('Users') private readonly userModel: Model<Users>) {}

  async createUser(createUserDto: UsersType) {
    try {
      const user = await this.userModel.create(createUserDto);
      return user;
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.REPOSITORY);
      throw new HttpException(error.message, ResponseCode.BAD_REQUEST);
    }
  }

  async findAllUsers() {
    try {
      return this.userModel.find();
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.REPOSITORY);
      throw new Error(error.message);
    }
  }
  async findByEmail(email: string) {
    try {
      return this.userModel.findOne({
        email: { $regex: new RegExp('^' + email.toLowerCase(), 'i') },
      });
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.REPOSITORY);
      throw new Error(error.message);
    }
  }

  async findById(_id: string, isDeleted: boolean) {
    try {
      return this.userModel.findOne({
        _id,
        isDeleted,
      });
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.REPOSITORY);
      throw new Error(error.message);
    }
  }

  async updateUserVerification(_id: string, isVerified: boolean) {
    try {
      await this.userModel.updateOne({ _id }, { isVerified });
      return;
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.REPOSITORY);
      throw new Error(error.message);
    }
  }

  async updateUserPassword(_id: string, newPassword: string) {
    try {
      await this.userModel.updateOne({ _id }, { password: newPassword });
      return;
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.REPOSITORY);
      throw new Error(error.message);
    }
  }
  async findUser(query: any = {}) {
    try {
      return this.userModel.findOne(query);
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.REPOSITORY);
      throw new Error(error.message);
    }
  }

  async deleteUser(_id: string) {
    try {
      await this.userModel.deleteOne({ _id });
      return;
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.REPOSITORY);
      throw new Error(error.message);
    }
  }

  async findByProviderId(id: string) {
    try {
      return this.userModel.findOne({ providerId: id });
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.REPOSITORY);
      throw new Error(error.message);
    }
  }
}
