import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { FavoriteEntity } from "../database/entities";

@Injectable()
export class FavoritesService {
  constructor(
    @InjectRepository(FavoriteEntity)
    private readonly favoritesRepository: Repository<FavoriteEntity>,
  ) {}

  create(body: Partial<FavoriteEntity>) {
    return this.favoritesRepository.save(this.favoritesRepository.create(body));
  }

  findAll(page = 1, limit = 20) {
    const take = Math.min(Math.max(limit, 1), 100);
    const currentPage = Math.max(page, 1);
    return this.favoritesRepository.findAndCount({
      skip: (currentPage - 1) * take,
      take,
      order: { created_at: "DESC" },
    });
  }

  findOne(userId: string, artifactId: string) {
    return this.favoritesRepository.findOne({
      where: { user_id: userId, artifact_id: artifactId },
    });
  }

  async remove(userId: string, artifactId: string) {
    await this.favoritesRepository.delete({
      user_id: userId,
      artifact_id: artifactId,
    });
    return { deleted: true };
  }
}
