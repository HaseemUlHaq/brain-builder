import { IsEmail, IsNotEmpty, isString, IsString } from 'class-validator';


export class CreateUserDto {
    @IsString()
    @IsNotEmpty()
    provider: string

    @IsString()
    @IsNotEmpty()
    providerId: string

    @IsString()
    @IsNotEmpty()
    token: string
}

