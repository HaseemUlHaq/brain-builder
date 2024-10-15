import { HttpException } from '@nestjs/common';
import axios from 'axios';
import { ResponseCode } from '../enums/enum';
export const sendEmail = async (to, obj) => {
    try {
        return await axios.post(`${process.env.MAILING_SERVER}/sendEmail`, {
            host: process.env.SMTP_HOST,
            port: process.env.SMTP_PORT,
            secure: 'false',
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASSWORD,
            from: process.env.SMTP_FROM,
            to,
            subject: obj.msg,
            html: obj.html,
        }, { headers: { 'Content-Type': 'application/json' } });

    } catch (error) {
        console.log(error)
        throw new HttpException(error.message, ResponseCode.BAD_REQUEST)
    }
};