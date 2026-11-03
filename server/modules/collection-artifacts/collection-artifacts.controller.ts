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
import { CollectionArtifactEntity } from "../database/entities";
import { CollectionArtifactsService } from "./collection-artifacts.service";

@UseGuards(JwtAuthGuard)
@Controller("collection-artifacts")
export class CollectionArtifactsController {
  constructor(private readonly service: CollectionArtifactsService) {}

  @Post()
  create(@Body() body: Partial<CollectionArtifactEntity>) {
    return this.service.create(body);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(":collectionId/:artifactId")
  findOne(
    @Param("collectionId") collectionId: string,
    @Param("artifactId") artifactId: string,
  ) {
    return this.service.findOne(collectionId, artifactId);
  }

  @Patch(":collectionId/:artifactId")
  update(
    @Param("collectionId") collectionId: string,
    @Param("artifactId") artifactId: string,
    @Body() body: Partial<CollectionArtifactEntity>,
  ) {
    return this.service.update(collectionId, artifactId, body);
  }

  @Delete(":collectionId/:artifactId")
  remove(
    @Param("collectionId") collectionId: string,
    @Param("artifactId") artifactId: string,
  ) {
    return this.service.remove(collectionId, artifactId);
  }
}
