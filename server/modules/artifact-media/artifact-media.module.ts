import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ArtifactMediaEntity } from "../database/entities";
import { ArtifactMediaController } from "./artifact-media.controller";
import { ArtifactMediaService } from "./artifact-media.service";

@Module({
  imports: [TypeOrmModule.forFeature([ArtifactMediaEntity])],
  controllers: [ArtifactMediaController],
  providers: [ArtifactMediaService],
})
export class ArtifactMediaModule {}
