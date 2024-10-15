import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { UsersRepositoryService } from 'src/repositories/user.repository';
import { MongooseModule } from '@nestjs/mongoose';
import { userSchema } from './entities/user.entity';
import { AuthModule } from '../auth/auth.module';
import { careerInformationSchema } from './entities/careerInformation.entity';
import { jobApplicationSchema } from './entities/jobApplication.entity';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: 'Users', schema: userSchema },
      { name: 'CareerInformation', schema: careerInformationSchema },
      { name: 'JobApplication', schema: jobApplicationSchema },
    ]),
    AuthModule,
  ],
  controllers: [UsersController],
  providers: [
    UsersService,
    UsersRepositoryService,
  ],
  exports: [UsersService, UsersRepositoryService],
})
export class UsersModule {}
