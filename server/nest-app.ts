import { ValidationPipe } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { ExpressAdapter } from "@nestjs/platform-express";
import { AppModule } from "./app.module";
import { DatabaseExceptionFilter } from "./exceptions/database-exception.filter";
import { JwtAuthGuard } from "./common/guards/jwt-auth.guard";
import { JwtService } from "@nestjs/jwt";
import { Reflector } from "@nestjs/core";
import { RolesGuard } from "./common/guards/roles.guard";

export async function registerNestOnExpress(app: any) {
  const nestApp = await NestFactory.create(AppModule, new ExpressAdapter(app), {
    logger: ["error", "warn", "log"],
  });

  nestApp.setGlobalPrefix("api/v1");
  nestApp.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidUnknownValues: false,
    }),
  );
  nestApp.useGlobalFilters(new DatabaseExceptionFilter());

  const reflector = nestApp.get(Reflector);
  const jwtService = nestApp.get(JwtService);
  nestApp.useGlobalGuards(
    new JwtAuthGuard(reflector, jwtService),
    new RolesGuard(reflector),
  );

  await nestApp.init();
}
