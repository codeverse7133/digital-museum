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
import { ExhibitionArtifactEntity } from "../database/entities";
import { ExhibitionArtifactsService } from "./exhibition-artifacts.service";

@UseGuards(JwtAuthGuard)
@Controller("exhibition-artifacts")
export class ExhibitionArtifactsController {
  constructor(private readonly service: ExhibitionArtifactsService) {}

  @Post()
  create(@Body() body: Partial<ExhibitionArtifactEntity>) {
    return this.service.create(body);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(":exhibitionId/:artifactId")
  findOne(
    @Param("exhibitionId") exhibitionId: string,
    @Param("artifactId") artifactId: string,
  ) {
    return this.service.findOne(exhibitionId, artifactId);
  }

  @Patch(":exhibitionId/:artifactId")
  update(
    @Param("exhibitionId") exhibitionId: string,
    @Param("artifactId") artifactId: string,
    @Body() body: Partial<ExhibitionArtifactEntity>,
  ) {
    return this.service.update(exhibitionId, artifactId, body);
  }

  @Delete(":exhibitionId/:artifactId")
  remove(
    @Param("exhibitionId") exhibitionId: string,
    @Param("artifactId") artifactId: string,
  ) {
    return this.service.remove(exhibitionId, artifactId);
  }
}
