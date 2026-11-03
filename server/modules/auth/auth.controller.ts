import { Body, Controller, Get, Post, UseGuards } from "@nestjs/common";
import { IsEmail, IsString, MinLength } from "class-validator";
import { CurrentUser } from "../../common/decorators/current-user.decorator";
import { Public } from "../../common/decorators/public.decorator";
import { JwtAuthGuard } from "../../common/guards/jwt-auth.guard";
import type { AuthUser } from "../../common/types/auth-user.interface";
import { AuthService } from "./auth.service";

class RegisterDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8)
  password: string;

  @IsString()
  displayName: string;
}

class LoginDto {
  @IsEmail()
  email: string;

  @IsString()
  password: string;
}

@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post("register")
  async register(@Body() body: RegisterDto) {
    return { data: await this.authService.register(body) };
  }

  @Public()
  @Post("login")
  async login(@Body() body: LoginDto) {
    return { data: await this.authService.login(body) };
  }

  @Public()
  @Post("admin/login")
  async adminLogin(@Body() body: LoginDto) {
    return { data: await this.authService.adminLogin(body) };
  }

  @UseGuards(JwtAuthGuard)
  @Get("me")
  me(@CurrentUser() user: AuthUser) {
    return { data: user };
  }
}
