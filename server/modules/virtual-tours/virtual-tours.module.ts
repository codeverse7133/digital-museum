import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { VirtualTourEntity } from "../database/entities";
import { VirtualToursController } from "./virtual-tours.controller";
import { VirtualToursService } from "./virtual-tours.service";

@Module({
  imports: [TypeOrmModule.forFeature([VirtualTourEntity])],
  controllers: [VirtualToursController],
  providers: [VirtualToursService],
})
export class VirtualToursModule {}
