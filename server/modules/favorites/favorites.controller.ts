import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
  UseGuards,
} from "@nestjs/common";
import { JwtAuthGuard } from "../../common/guards/jwt-auth.guard";
import { FavoriteEntity } from "../database/entities";
import { FavoritesService } from "./favorites.service";

@UseGuards(JwtAuthGuard)
@Controller("favorites")
export class FavoritesController {
  constructor(private readonly favoritesService: FavoritesService) {}

  @Post()
  create(@Body() body: Partial<FavoriteEntity>) {
    return this.favoritesService.create(body);
  }

  @Get()
  async findAll(@Query("page") page = "1", @Query("limit") limit = "20") {
    const [data, total] = await this.favoritesService.findAll(
      Number(page),
      Number(limit),
    );

    return {
      data,
      meta: { total, page: Number(page), limit: Number(limit) },
    };
  }

  @Get(":userId/:artifactId")
  findOne(
    @Param("userId") userId: string,
    @Param("artifactId") artifactId: string,
  ) {
    return this.favoritesService.findOne(userId, artifactId);
  }

  @Delete(":userId/:artifactId")
  remove(
    @Param("userId") userId: string,
    @Param("artifactId") artifactId: string,
  ) {
    return this.favoritesService.remove(userId, artifactId);
  }
}
