import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ContentSourceEntity } from "../database/entities";
import { ContentSourcesController } from "./content-sources.controller";
import { ContentSourcesService } from "./content-sources.service";

@Module({
  imports: [TypeOrmModule.forFeature([ContentSourceEntity])],
  controllers: [ContentSourcesController],
  providers: [ContentSourcesService],
})
export class ContentSourcesModule {}
