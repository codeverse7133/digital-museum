import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { ArtifactMediaEntity } from "../database/entities";

@Injectable()
export class ArtifactMediaService {
  constructor(
    @InjectRepository(ArtifactMediaEntity)
    private readonly repository: Repository<ArtifactMediaEntity>,
  ) {}

  create(body: Partial<ArtifactMediaEntity>) {
    return this.repository.save(this.repository.create(body));
  }

  findAll() {
    return this.repository.find({ order: { display_order: "ASC" } });
  }

  findOne(artifactId: string, mediaAssetId: string) {
    return this.repository.findOne({
      where: { artifact_id: artifactId, media_asset_id: mediaAssetId },
    });
  }

  async update(
    artifactId: string,
    mediaAssetId: string,
    body: Partial<ArtifactMediaEntity>,
  ) {
    await this.repository.update(
      { artifact_id: artifactId, media_asset_id: mediaAssetId },
      body,
    );
    return this.findOne(artifactId, mediaAssetId);
  }

  async remove(artifactId: string, mediaAssetId: string) {
    await this.repository.delete({
      artifact_id: artifactId,
      media_asset_id: mediaAssetId,
    });
    return { deleted: true };
  }
}
