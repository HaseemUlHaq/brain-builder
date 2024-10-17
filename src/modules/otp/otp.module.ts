import { forwardRef, Module } from '@nestjs/common';
import { OtpService } from './otp.service';
import { OtpController } from './otp.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Otp } from './entities/otp.entity';
import { OtpsRepositoryService } from 'src/repositories/otps.repository';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Otp]),
    forwardRef(() => UsersModule),
  ],
  controllers: [OtpController],
  providers: [OtpService, OtpsRepositoryService],
  exports: [OtpService, OtpsRepositoryService],
})
export class OtpModule {}
