import { TypeOrmModuleOptions } from "@nestjs/typeorm";
import { ConfigService } from "@nestjs/config";
import { ALL_ENTITIES } from "../modules/database/entities";

export const databaseConfig = (
  configService: ConfigService,
): TypeOrmModuleOptions => {
  const databaseUrl = configService.get("DATABASE_URL");
  if (databaseUrl) {
    return {
      type: "postgres",
      url: databaseUrl,
      entities: ALL_ENTITIES,
      synchronize: configService.get("DB_SYNCHRONIZE") === "true",
    };
  }
  return {
    type: "postgres",
    host: configService.get("DATABASE_HOST"),
    port: Number(configService.get("DATABASE_PORT") ?? 5432),
    username: configService.get("DATABASE_USERNAME"),
    password: configService.get("DATABASE_PASSWORD"),
    database: configService.get("DATABASE_NAME"),
    entities: ALL_ENTITIES,
    synchronize: configService.get("DB_SYNCHRONIZE") === "true",
  };
};
