import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ExhibitionArtifactEntity } from "../database/entities";
import { ExhibitionArtifactsController } from "./exhibition-artifacts.controller";
import { ExhibitionArtifactsService } from "./exhibition-artifacts.service";

@Module({
  imports: [TypeOrmModule.forFeature([ExhibitionArtifactEntity])],
  controllers: [ExhibitionArtifactsController],
  providers: [ExhibitionArtifactsService],
})
export class ExhibitionArtifactsModule {}
