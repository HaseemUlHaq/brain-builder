import * as dayjs from "dayjs";

export const generateOtp = () => {
    let code;
    if(process.env.DEFAULT_OTP){
        code = Number(process.env.DEFAULT_OTP)
    }else{
        code =  Math.floor(100000 + Math.random() * 900000)
    }

    const otp = {
        code,
        expires: dayjs().add(Number(process.env.OTP_EXPIRY_TIME), 'm').unix().toString(),
    };
    return otp;

}


