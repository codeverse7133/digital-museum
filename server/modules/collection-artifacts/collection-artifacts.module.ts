import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { CollectionArtifactEntity } from "../database/entities";
import { CollectionArtifactsController } from "./collection-artifacts.controller";
import { CollectionArtifactsService } from "./collection-artifacts.service";

@Module({
  imports: [TypeOrmModule.forFeature([CollectionArtifactEntity])],
  controllers: [CollectionArtifactsController],
  providers: [CollectionArtifactsService],
})
export class CollectionArtifactsModule {}
