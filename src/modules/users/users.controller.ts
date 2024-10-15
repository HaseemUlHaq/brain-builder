import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  HttpException,
  Req,
  Res,
  Logger,
  UseInterceptors,
  UploadedFile,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import {
  LOGGER_CONTEXT,
  ResponseCode,
  ResponseMessage,
  Role,
} from 'src/utils/enums/enum';
import { AuthGuard } from 'src/utils/config/auth.guard';
import { Roles } from 'src/utils/config/roles.decorator';
import { Response, Request, Express } from 'express';
import { FileInterceptor } from '@nestjs/platform-express';
import { EmployeeInformationDto } from './dto/employeeInformation.dto';
import { decodeToken } from 'src/utils/jwt/token';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @UseGuards(AuthGuard)
  @Roles(Role.MASTER_ADMIN)
  @Post()
  async create(@Body() createUserDto: CreateUserDto, @Res() res: Response) {
    try {
      await this.usersService.create(createUserDto);

      return res.status(ResponseCode.CREATED_SUCCESSFULLY).json({
        status: ResponseCode.CREATED_SUCCESSFULLY,
        message: ResponseMessage.CREATED_SUCCESSFULLY,
      });
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.CONTROLLER);
      throw new HttpException(error.message, ResponseCode.BAD_REQUEST);
    }
  }

  @UseGuards(AuthGuard)
  @Get()
  async findAll(@Res() res: Response) {
    try {
      const result = await this.usersService.findAll();

      if (!result.length) {
        return res.status(ResponseCode.CONTENT_NOT_FOUND).json({
          status: ResponseCode.CONTENT_NOT_FOUND,
          message: ResponseMessage.CONTENT_NOT_FOUND,
        });
      }

      return res.status(ResponseCode.SUCCESS).json({
        status: ResponseCode.SUCCESS,
        data: result,
        message: ResponseMessage.SUCCESS,
      });
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.CONTROLLER);
      throw new HttpException(error.message, ResponseCode.BAD_REQUEST);
    }
  }

  @UseGuards(AuthGuard)
  @Roles(Role.MASTER_ADMIN, Role.GENERAL_MANAGER)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(+id);
  }

  // @UseGuards(AuthGuard)
  // @Roles(Role.COURIER_CLERK, Role.GENERAL_MANAGER)
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(+id, updateUserDto);
  }

  @UseGuards(AuthGuard)
  @Delete()
  async remove(@Res() res: Response, @Req() req: Request) {
    try {
      await this.usersService.delete(req);
      return res.status(ResponseCode.SUCCESS).json({
        status: ResponseCode.SUCCESS,
        message: ResponseMessage.DELETED_SUCCESSFULLY,
      });
    } catch (error) {
      Logger.error(error, LOGGER_CONTEXT.CONTROLLER);
      throw new HttpException(error.message, ResponseCode.BAD_REQUEST);
    }
  }
}
