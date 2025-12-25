import {
  Injectable,
  Logger,
  UnauthorizedException,
  ExecutionContext,
} from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";

@Injectable()
export class JwtAuthGuard extends AuthGuard("jwt") {
  private readonly logger = new Logger(JwtAuthGuard.name);

  // Override to provide clearer logs and messages when auth fails
  handleRequest(err: any, user: any, info: any, context: ExecutionContext) {
    if (err) {
      this.logger.error("Authentication error", err);
      throw err;
    }

    if (!user) {
      const message = info?.message || "Unauthorized";
      this.logger.warn(`Authentication failed: ${message}`);
      // expose the reason in the response message for easier debugging
      throw new UnauthorizedException(message);
    }

    return user;
  }
}
