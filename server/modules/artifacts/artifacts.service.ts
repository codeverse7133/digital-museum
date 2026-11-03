import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { ArtifactEntity } from "../database/entities";
import { CrudBaseService } from "../../shared/crud-base.service";

@Injectable()
export class ArtifactsService extends CrudBaseService<ArtifactEntity> {
  constructor(
    @InjectRepository(ArtifactEntity)
    repository: Repository<ArtifactEntity>,
  ) {
    super(repository);
  }
}
