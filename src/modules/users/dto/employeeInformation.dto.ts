import {
  IsArray,
  isArray,
  IsEmail,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';

export class EmployeeInformationDto {
  @IsString()
  @IsOptional()
  userId: string;

  @IsString()
  @IsOptional()
  jobId: string;

  @IsEmail()
  @IsOptional()
  email: string;

  @IsString()
  @IsOptional()
  linkToLinkedInProfile: string;

  @IsString()
  @IsOptional()
  yearsOfProfessionalExperience: String;

  @IsString()
  @IsOptional()
  highestAcademicDegree: string;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  industriesWorkedIn: Array<string>;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  rolesWorkedIn: Array<string>;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  skills: Array<string>;

  @IsString()
  @IsOptional()
  profession: string;

  @IsString()
  @IsOptional()
  currentAddress: string;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  locationsWorkedIn: Array<string>;

  @IsString()
  @IsOptional()
  applicantName: string;

  @IsString()
  @IsOptional()
  contactNumber: string;

  @IsString()
  @IsOptional()
  resume: string;

  @IsString()
  @IsOptional()
  currentEmployer: string;

  @IsString()
  @IsOptional()
  currentJobTitle: string;

  @IsString()
  @IsOptional()
  pronouns: string;

  @IsString()
  @IsOptional()
  cnic: string;

  @IsString()
  @IsOptional()
  designation: string;
}
