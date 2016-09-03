import { clerkClient } from '@clerk/clerk-sdk-node';
import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
  Logger,
} from '@nestjs/common';
import { MESSAGES } from '../constants/errors/errors.constants';

@Injectable()
export class ClerkAuthGuard implements CanActivate {
  private readonly logger = new Logger(ClerkAuthGuard.name);

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();

    // Get the session token from cookies or Authorization header
    let sessionToken = request.cookies?.__session;

    if (!sessionToken) {
      const authHeader = request.headers.authorization;

      // Extract the token from "Bearer <token>" format
      if (authHeader?.startsWith('Bearer ')) {
        sessionToken = authHeader.split(' ')[1];
      }
    }

    // Check if the session token exists
    if (!sessionToken) {
      this.logger.warn('No session token found in cookies or Authorization header.');
      throw new UnauthorizedException(MESSAGES.ERROR_NOT_AUTHENTICATED);
    }

    try {
      // Verify the session token using Clerk SDK
      const verifiedToken = await clerkClient.verifyToken(sessionToken, {
        secretKey: 'sk_test_6pc4wMTA2ReDPpiXYdsYOmGVpxwAP1s4xPmTt37SHT',
      });

      const userId = verifiedToken.sub; // Extract user ID from the token
      const user = await clerkClient.users.getUser(userId);
      request.user = user; // Attach user details to the request for use in controllers

      return true;
    } catch (err) {
      this.logger.error('Failed to verify session token:', err.message);
      throw new UnauthorizedException('Invalid or expired session token.');
    }
  }
}
