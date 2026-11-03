import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import * as bcrypt from "bcryptjs";
import { PlatformRole, UserEntity } from "../database/entities";

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly usersRepository: Repository<UserEntity>,
    private readonly jwtService: JwtService,
  ) {}

  async register(input: {
    email: string;
    password: string;
    displayName: string;
  }): Promise<{ id: string; email: string; displayName: string }> {
    const exists = await this.usersRepository.findOne({
      where: { email: input.email.toLowerCase() },
    });

    if (exists) {
      throw new BadRequestException("Email already exists");
    }

    const password_hash = await bcrypt.hash(input.password, 10);

    const user = await this.usersRepository.save(
      this.usersRepository.create({
        email: input.email.toLowerCase(),
        password_hash,
        display_name: input.displayName,
        status: "active",
        platform_role: PlatformRole.USER,
      }),
    );

    return {
      id: user.id,
      email: user.email,
      displayName: user.display_name,
    };
  }

  async login(input: { email: string; password: string }): Promise<{
    accessToken: string;
    expiresIn: number;
    user: {
      id: string;
      email: string;
      displayName: string;
      platformRole: PlatformRole;
    };
  }> {
    const user = await this.usersRepository
      .createQueryBuilder("u")
      .addSelect("u.password_hash")
      .where("u.email = :email", { email: input.email.toLowerCase() })
      .getOne();

    if (!user) {
      throw new UnauthorizedException("Invalid credentials");
    }

    const isValid = await bcrypt.compare(input.password, user.password_hash);
    if (!isValid) {
      throw new UnauthorizedException("Invalid credentials");
    }

    if (user.status !== "active") {
      throw new UnauthorizedException("Account is not active");
    }

    const payload = {
      sub: user.id,
      email: user.email,
      platformRole: user.platform_role,
    };

    const accessToken = await this.jwtService.signAsync(payload, {
      expiresIn: "15m",
    });

    return {
      accessToken,
      expiresIn: 900,
      user: {
        id: user.id,
        email: user.email,
        displayName: user.display_name,
        platformRole: user.platform_role,
      },
    };
  }

  async adminLogin(input: { email: string; password: string }) {
    const result = await this.login(input);
    if (result.user.platformRole !== PlatformRole.ADMIN) {
      throw new UnauthorizedException("Admin role required");
    }
    return result;
  }
}
