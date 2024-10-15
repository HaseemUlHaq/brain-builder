export enum ResponseCode {
  CREATED_SUCCESSFULLY = 201,
  SUCCESS = 200,
  CONTENT_NOT_FOUND = 204,
  NOT_FOUND = 404,
  BAD_REQUEST = 400,
  GONE = 410,
  CONFLICT = 410,
  UN_AUTHORIZED = 401,
  FORBIDDEN_RESOURCE = 403,
}

export enum Constants {
  FIRST_DAY_MAX_TOKEN = 5000,
  SECOND_DAY_MAX_TOKEN = 10000,
  THIRD_DAY_MAX_TOKEN = 15000,
}

export enum ResponseMessage {
  LIMIT_EXCEED = 'end',
  CREATED_SUCCESSFULLY = 'Created Successfully!',
  ALREADY_DELETED = 'User already deleted',
  DELETED_SUCCESSFULLY = 'Deleted Successfully',
  SUCCESS = 'Success',
  CONTENT_NOT_FOUND = 'Content Not Found',
  NOT_FOUND = 'Not Found',
  BAD_REQUEST = 'Bad Request',
  UN_AUTHORIZED = 'Un-Authorized',
  FORBIDDEN_RESOURCE = 'Forbidden Resource',
  RESEND_OTP = 'Resent Successfully',
  FORGOT_PASS_OTP = 'An OTP code has been sent to your email address',
  PASSWORD_UPDATED = 'Password Updated successfully',
  OTP_CREATED = 'OTP Created successfully',
  LOGIN_SUCCESS = 'Login successful',
}

export enum Gender {
  MALE = 'male',
  FEMALE = 'female',
}

export enum ErrorMessage {
  USER_EXISTS = 'User Already Exists',
  INVALID_CREDIENTIALS = 'Invalid Credentials',
  GOOGLE_PROVIDER_ISSUE = 'Error in Google Auth Provider',
  EMAIL_NOT_FOUND = 'This email doesn`t exist',
  EMAIL_NOT_VERIFIED = 'Please Verify Your Email',
  USER_NOT_FOUND = 'User Not Found',
  INVALID_OTP = 'Invalid OTP',
  OTP_LENGTH = 'Length must be 6 characters long',
  OTP_EXPIRED = 'OTP Expired',
  SOCIAL_LOGIN = 'You are only authorized to login with Google',
  ONLY_ALPHABETS = 'Only alphabets are allowed in name',
  SINGLE_SPACE = 'In name field only one space is allowed between words',
  SPACES_ON_START_END = 'In name field spaces are not allowed at start and end',
  INVALID_EMAIL = 'sorry, only letters (a-z), numbers (0-9) and periods (._-) are allowed',
  SPACES_IN_PASSWORD = 'Spaces are not allowed in password',
  PASSWORD_PATTERN = 'Password must have at least one upper case, lower case, number and special character',
  PASSWORD_MAX_VALUE = 'Password must be less than or equal to 24 characters',
  PASSWORD_MIN_VALUE = 'Password must be longer than or equal to 8 characters',
  NAME_MAX_VALUE = 'Name must be less than or equal to 32 characters',
  FIRST_DAY_TOKEN_CONSUMED = 'First day free token has been consumed.',
  SECOND_DAY_TOKEN_CONSUMED = 'Second day free token has been consumed.',
  THIRD_DAY_TOKEN_CONSUMED = 'Third day free token has been consumed.',
}

export enum Role {
  MASTER_ADMIN = 'MasterAdmin',
  COMPANY_ADMIN = 'CompanyAdmin',
  GENERAL_MANAGER = 'GeneralManager',
  FINANCE_MANAGER = 'FinanceManager',
  RIDER_USER = 'Rider',
  COURIER_CLERK = 'CourierClerk',
}

export enum DescriptionType {
  AI = 'ai',
}

export enum NodeEnv {
  DEVELOPMENT = 'development',
  STAGING = 'staging',
  TESTNG = 'testing',
  PRODUCTION = 'production',
}

export enum UserPlans {
  FREE = 'Free',
  CLASSIC = 'Classic',
  ADVANCE = 'Advance',
}

export enum MaxTokens {
  FREE = 1000,
  CLASSIC = 2000,
  ADVANCE = 2000,
  TURBO = 1000,
}

export enum OtpStatus {
  UNUSED = 'UNUSED',
  CONSUMED = 'CONSUMED',
  EXPIRED = 'EXPIRED',
}

export enum LOGGER_CONTEXT {
  REPOSITORY = 'Repository',
  CONTROLLER = 'Controller',
  SERVICE = 'Service',
}

export const Regex = {
  SPACES_ON_START_AND_END:
    /^[^\s]?[a-zA-Z\d`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]+(\s*[a-zA-Z\d`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]+)*[^\s]?$/,
  SINGLE_SPACE_BETWEEN_WORDS:
    /^[a-zA-Z\d`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]+(\s{0,1}[a-zA-Z\d`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]+)*$/,
  ONLY_ALPHABETS: /^[-a-zA-Z-()]+(\s{0,1}[-a-zA-Z-()]+)*$/,
  VALIDATE_EMAIL: /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,4})+$/,
  CHECK_SPACES_IN_PASSWORD:
    /^[^\s]?[a-zA-Z\d`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]+(^\s*[a-zA-Z\d`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]+)*[^\s]?$/,
  VALIDATE_PASSWORD_PATTERN:
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*\W)(?!.*[\s]).*$/,
};
