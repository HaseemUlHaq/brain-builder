import * as jwt from 'jsonwebtoken';
import Token from '../../utils/types/token.type';

export const generateToken = (data): String => {
  try {
    console.log(data);
    const tokenData: Token = {
      _id: data._id,
      id: data._id,
      name: data.name,
      email: data.email,
    };
    const token = jwt.sign(tokenData, process.env.JWT_SECRET_KEY, {
      expiresIn: process.env.TOKEN_EXPIRY_TIME,
    });
    return token;
  } catch (error) {
    throw new Error(error);
  }
};

export const decodeToken = (bearerToken: string) => {
  try {
    const token = bearerToken.substring(7, bearerToken.length);
    const decodeToken = jwt.decode(token, { complete: true });
    if (decodeToken && decodeToken.payload) {
      return decodeToken.payload;
    }
  } catch (error) {
    throw new Error(error);
  }
};

export const verifyToken = (bearerToken: string) => {
  try {
    const token = bearerToken.substring(7, bearerToken.length);
    const isValid = jwt.verify(token, process.env.JWT_SECRET_KEY);
    if (isValid) {
      return true;
    } else {
      return false;
    }
  } catch (error) {
    return false;
  }
};
