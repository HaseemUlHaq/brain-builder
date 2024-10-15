import { IsEmail, IsNumber, IsOptional, isString, IsString, Max, MaxLength, Min, MinLength } from "class-validator";

export class CreateOtpDto {
    @IsNumber()
    code: number

    @IsString()
    @IsOptional()
    status?: string

    @IsString()
    userId: string

    @IsString()
    expiry: string

    @IsString()
    @IsOptional()
    flag?: string
}

export class verifyOtpDto {
    @IsNumber()
    code: number

    @IsEmail()
    email: string

}

export class resendOTP {
    @IsEmail()
    email: string
}
