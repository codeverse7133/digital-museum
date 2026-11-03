import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { NarrationEntity } from "../database/entities";
import { NarrationsController } from "./narrations.controller";
import { NarrationsService } from "./narrations.service";

@Module({
  imports: [TypeOrmModule.forFeature([NarrationEntity])],
  controllers: [NarrationsController],
  providers: [NarrationsService],
})
export class NarrationsModule {}
