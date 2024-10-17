import { HttpException, Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm'; // Import InjectRepository
import { Repository } from 'typeorm'; // Import Repository
import { User } from 'src/modules/users/entities/user.entity'; // Import the User entity
import { UsersType } from 'src/modules/users/entities/user.entity';
import { LOGGER_CONTEXT, ResponseCode } from 'src/utils/enums/enum';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersRepositoryService {
  constructor(
    @InjectRepository(User) // Use InjectRepository for TypeORM
    private readonly userRepository: Repository<User>,
  ) {}

  async createUser(createUserDto: UsersType) {
    try {
      const user = this.userRepository.create(createUserDto);
      // Hash the password before saving
      if (createUserDto.password) {
        user.password = await bcrypt.hash(createUserDto.password, 10);
      }
      return await this.userRepository.save(user); // Save the user to the database
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.REPOSITORY);
      throw new HttpException(error.message, ResponseCode.BAD_REQUEST);
    }
  }

  async findAllUsers() {
    try {
      return await this.userRepository.find(); // Fetch all users
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.REPOSITORY);
      throw new Error(error.message);
    }
  }

  async findByEmail(email: string) {
    try {
      return await this.userRepository.findOne({
        where: { email: email.toLowerCase() }, // Use TypeORM query
      });
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.REPOSITORY);
      throw new Error(error.message);
    }
  }

  async findById(_id: string) {
    try {
      return await this.userRepository.findOne({
        where: { id: _id, isDeleted: false }, // Use TypeORM query
      });
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.REPOSITORY);
      throw new Error(error.message);
    }
  }

  async updateUserVerification(_id: string, isVerified: boolean) {
    try {
      await this.userRepository.update(_id, { isVerified }); // Update the user
      return;
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.REPOSITORY);
      throw new Error(error.message);
    }
  }

  async updateUserPassword(_id: string, newPassword: string) {
    try {
      const hashedPassword = await bcrypt.hash(newPassword, 10);
      await this.userRepository.update(_id, { password: hashedPassword }); // Update the password
      return;
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.REPOSITORY);
      throw new Error(error.message);
    }
  }

  async findUser(query: any = {}) {
    try {
      return await this.userRepository.findOne({ where: query }); // Use TypeORM query
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.REPOSITORY);
      throw new Error(error.message);
    }
  }

  async deleteUser(_id: string) {
    try {
      await this.userRepository.delete(_id); // Delete the user
      return;
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.REPOSITORY);
      throw new Error(error.message);
    }
  }

  async findByProviderId(id: string) {
    try {
      return await this.userRepository.findOne({
        where: { providerId: id }, // Use TypeORM query
      });
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.REPOSITORY);
      throw new Error(error.message);
    }
  }
}
