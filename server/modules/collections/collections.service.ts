import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CollectionEntity } from "../database/entities";
import { CrudBaseService } from "../../shared/crud-base.service";

@Injectable()
export class CollectionsService extends CrudBaseService<CollectionEntity> {
  constructor(
    @InjectRepository(CollectionEntity)
    repository: Repository<CollectionEntity>,
  ) {
    super(repository);
  }
}
