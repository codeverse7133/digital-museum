import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { ExhibitionArtifactEntity } from "../database/entities";

@Injectable()
export class ExhibitionArtifactsService {
  constructor(
    @InjectRepository(ExhibitionArtifactEntity)
    private readonly repository: Repository<ExhibitionArtifactEntity>,
  ) {}

  create(body: Partial<ExhibitionArtifactEntity>) {
    return this.repository.save(this.repository.create(body));
  }

  findAll() {
    return this.repository.find();
  }

  findOne(exhibitionId: string, artifactId: string) {
    return this.repository.findOne({
      where: { exhibition_id: exhibitionId, artifact_id: artifactId },
    });
  }

  async update(
    exhibitionId: string,
    artifactId: string,
    body: Partial<ExhibitionArtifactEntity>,
  ) {
    await this.repository.update(
      { exhibition_id: exhibitionId, artifact_id: artifactId },
      body,
    );
    return this.findOne(exhibitionId, artifactId);
  }

  async remove(exhibitionId: string, artifactId: string) {
    await this.repository.delete({
      exhibition_id: exhibitionId,
      artifact_id: artifactId,
    });
    return { deleted: true };
  }
}
