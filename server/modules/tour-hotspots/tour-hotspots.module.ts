import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { TourHotspotEntity } from "../database/entities";
import { TourHotspotsController } from "./tour-hotspots.controller";
import { TourHotspotsService } from "./tour-hotspots.service";

@Module({
  imports: [TypeOrmModule.forFeature([TourHotspotEntity])],
  controllers: [TourHotspotsController],
  providers: [TourHotspotsService],
})
export class TourHotspotsModule {}
