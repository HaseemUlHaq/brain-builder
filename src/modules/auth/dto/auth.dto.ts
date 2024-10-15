import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MinLength,
  Matches,
  MaxLength,
  IsOptional,
} from 'class-validator';
import { ErrorMessage, Regex } from 'src/utils/enums/enum';

export class LoginAuthDto {
  @IsEmail()
  @Matches(Regex.VALIDATE_EMAIL, {
    message: ErrorMessage.INVALID_EMAIL,
  })
  email: string;

  @IsString()
  @IsNotEmpty()
  @Matches(Regex.CHECK_SPACES_IN_PASSWORD, {
    message: ErrorMessage.SPACES_IN_PASSWORD,
  })
  @MinLength(8)
  @MaxLength(24, {
    message: ErrorMessage.PASSWORD_MAX_VALUE,
  })
  password: string;
}

export class ForgotAuthDto {
  @IsEmail()
  @Matches(Regex.VALIDATE_EMAIL, {
    message: ErrorMessage.INVALID_EMAIL,
  })
  email: string;
}

export class GenerateOtpDto {
  @IsEmail()
  @Matches(Regex.VALIDATE_EMAIL, {
    message: ErrorMessage.INVALID_EMAIL,
  })
  email: string;
}

export class ResetAuthDto {
  @MinLength(8, {
    message: ErrorMessage.PASSWORD_MIN_VALUE,
  })
  @MaxLength(24, {
    message: ErrorMessage.PASSWORD_MAX_VALUE,
  })
  @Matches(Regex.CHECK_SPACES_IN_PASSWORD, {
    message: ErrorMessage.SPACES_IN_PASSWORD,
  })
  @Matches(Regex.VALIDATE_PASSWORD_PATTERN, {
    message: ErrorMessage.PASSWORD_PATTERN,
  })
  @IsNotEmpty()
  @IsString()
  newPassword: string;
}

export class SignupAuthDto {
  @IsString()
  @IsNotEmpty()
  @Matches(Regex.SPACES_ON_START_AND_END, {
    message: ErrorMessage.SPACES_ON_START_END,
  })
  @Matches(Regex.SINGLE_SPACE_BETWEEN_WORDS, {
    message: ErrorMessage.SINGLE_SPACE,
  })
  @Matches(Regex.ONLY_ALPHABETS, {
    message: ErrorMessage.ONLY_ALPHABETS,
  })
  @MinLength(2)
  @MaxLength(32, {
    message: ErrorMessage.NAME_MAX_VALUE,
  })
  name: string;

  @IsEmail()
  @Matches(Regex.VALIDATE_EMAIL, {
    message: ErrorMessage.INVALID_EMAIL,
  })
  email: string;

  @MaxLength(24, {
    message: ErrorMessage.PASSWORD_MAX_VALUE,
  })
  @MinLength(8)
  @Matches(Regex.CHECK_SPACES_IN_PASSWORD, {
    message: ErrorMessage.SPACES_IN_PASSWORD,
  })
  @Matches(Regex.VALIDATE_PASSWORD_PATTERN, {
    message: ErrorMessage.PASSWORD_PATTERN,
  })
  @IsNotEmpty()
  @IsString()
  password: string;

  @IsOptional()
  @IsString()
  designation: string;

  @IsOptional()
  @IsString()
  company: string;
}

export interface JwtPayload {
  _id: string;
  id: string;
  name: string;
  email: string;
}

export class UpdateAuthDto {}
