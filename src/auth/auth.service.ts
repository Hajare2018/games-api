import {
  Injectable,
  UnauthorizedException,
  ConflictException,
} from "@nestjs/common";
import { UsersService } from "../users/users.service";
import * as bcrypt from "bcrypt";
import { JwtService } from "@nestjs/jwt";
import { SignupDto } from "./dto/signup.dto";

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService
  ) {}

  async signup(dto: SignupDto) {
    const existing = await this.usersService.findByEmail(dto.email);
    if (existing) throw new ConflictException("Email already registered");

    const saltRounds = Number(process.env.BCRYPT_SALT_ROUNDS) || 12;
    const hash = await bcrypt.hash(dto.password, saltRounds);
    const user = await this.usersService.create(dto.email, hash);
    // never return password
    // You may also want to send a verification email in prod
    return { id: user.id, email: user.email, createdAt: user.createdAt };
  }

  async validateUser(email: string, password: string) {
    const user = await this.usersService.findByEmail(email);
    if (!user) return null;
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return null;
    return user;
  }

  async login(email: string) {
    const user = await this.usersService.findByEmail(email);
    if (!user) throw new UnauthorizedException();
    const payload = { sub: user.id, email: user.email };
    return {
      access_token: this.jwtService.sign(payload, {
        secret: process.env.JWT_SECRET || "secret",
        expiresIn: process.env.JWT_EXPIRATION || "3600s",
      }),
      token_type: "bearer",   
      expires_in: process.env.JWT_EXPIRATION || "3600s",
    };
  }
}
