import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CollectionArtifactEntity } from "../database/entities";

@Injectable()
export class CollectionArtifactsService {
  constructor(
    @InjectRepository(CollectionArtifactEntity)
    private readonly repository: Repository<CollectionArtifactEntity>,
  ) {}

  create(body: Partial<CollectionArtifactEntity>) {
    return this.repository.save(this.repository.create(body));
  }

  findAll() {
    return this.repository.find({ order: { created_at: "DESC" } });
  }

  findOne(collectionId: string, artifactId: string) {
    return this.repository.findOne({
      where: { collection_id: collectionId, artifact_id: artifactId },
    });
  }

  async update(
    collectionId: string,
    artifactId: string,
    body: Partial<CollectionArtifactEntity>,
  ) {
    await this.repository.update(
      { collection_id: collectionId, artifact_id: artifactId },
      body,
    );
    return this.findOne(collectionId, artifactId);
  }

  async remove(collectionId: string, artifactId: string) {
    await this.repository.delete({
      collection_id: collectionId,
      artifact_id: artifactId,
    });
    return { deleted: true };
  }
}
