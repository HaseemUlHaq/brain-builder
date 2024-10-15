import { Injectable, ExecutionContext } from '@nestjs/common';
import { verifyToken } from '../jwt/token';

@Injectable()
export class AuthGuard {
  async canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest();
    request;
    return verifyToken(request.headers.authorization);
  }
}
