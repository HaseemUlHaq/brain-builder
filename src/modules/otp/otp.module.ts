import { forwardRef, Module } from '@nestjs/common';
import { OtpService } from './otp.service';
import { OtpController } from './otp.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { otpSchema } from './entities/otp.entity';
import { OtpsRepositoryService } from 'src/repositories/otps.repository';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [MongooseModule.forFeature([{ name: 'Otps', schema: otpSchema }]), forwardRef(() => UsersModule)],
  controllers: [OtpController],
  providers: [OtpService, OtpsRepositoryService],
  exports: [OtpService, OtpsRepositoryService]
})
export class OtpModule { }
