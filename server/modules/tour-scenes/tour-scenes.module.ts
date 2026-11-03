import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { TourSceneEntity } from "../database/entities";
import { TourScenesController } from "./tour-scenes.controller";
import { TourScenesService } from "./tour-scenes.service";

@Module({
  imports: [TypeOrmModule.forFeature([TourSceneEntity])],
  controllers: [TourScenesController],
  providers: [TourScenesService],
})
export class TourScenesModule {}
