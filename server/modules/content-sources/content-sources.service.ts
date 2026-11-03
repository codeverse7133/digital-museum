import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { ContentSourceEntity } from "../database/entities";
import { CrudBaseService } from "../../shared/crud-base.service";

@Injectable()
export class ContentSourcesService extends CrudBaseService<ContentSourceEntity> {
  constructor(
    @InjectRepository(ContentSourceEntity)
    repository: Repository<ContentSourceEntity>,
  ) {
    super(repository);
  }
}
