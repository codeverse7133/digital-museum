import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { MuseumEntity } from "../database/entities";
import { MuseumsController } from "./museums.controller";
import { MuseumsService } from "./museums.service";

@Module({
  imports: [TypeOrmModule.forFeature([MuseumEntity])],
  controllers: [MuseumsController],
  providers: [MuseumsService],
})
export class MuseumsModule {}
