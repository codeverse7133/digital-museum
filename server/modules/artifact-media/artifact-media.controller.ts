import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from "@nestjs/common";
import { JwtAuthGuard } from "../../common/guards/jwt-auth.guard";
import { ArtifactMediaEntity } from "../database/entities";
import { ArtifactMediaService } from "./artifact-media.service";

@UseGuards(JwtAuthGuard)
@Controller("artifact-media")
export class ArtifactMediaController {
  constructor(private readonly service: ArtifactMediaService) {}

  @Post()
  create(@Body() body: Partial<ArtifactMediaEntity>) {
    return this.service.create(body);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(":artifactId/:mediaAssetId")
  findOne(
    @Param("artifactId") artifactId: string,
    @Param("mediaAssetId") mediaAssetId: string,
  ) {
    return this.service.findOne(artifactId, mediaAssetId);
  }

  @Patch(":artifactId/:mediaAssetId")
  update(
    @Param("artifactId") artifactId: string,
    @Param("mediaAssetId") mediaAssetId: string,
    @Body() body: Partial<ArtifactMediaEntity>,
  ) {
    return this.service.update(artifactId, mediaAssetId, body);
  }

  @Delete(":artifactId/:mediaAssetId")
  remove(
    @Param("artifactId") artifactId: string,
    @Param("mediaAssetId") mediaAssetId: string,
  ) {
    return this.service.remove(artifactId, mediaAssetId);
  }
}
