import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersRepositoryService } from 'src/repositories/user.repository';
import { MongooseModule } from '@nestjs/mongoose';
import { userSchema } from '../users/entities/user.entity';
import { APP_GUARD } from '@nestjs/core';
import { RolesGuard } from 'src/utils/config/roles.guard';
import { OAuth2Client } from 'google-auth-library';
import { OtpModule } from '../otp/otp.module';
@Module({
  imports: [MongooseModule.forFeature([{ name: 'Users', schema: userSchema }]), OAuth2Client, OtpModule],
  controllers: [AuthController],
  providers: [AuthService, UsersRepositoryService, {
    provide: APP_GUARD,
    useClass: RolesGuard,
  }, OAuth2Client],
  exports: [AuthService]
})
export class AuthModule { }
