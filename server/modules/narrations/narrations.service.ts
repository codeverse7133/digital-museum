import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { NarrationEntity } from "../database/entities";
import { CrudBaseService } from "../../shared/crud-base.service";

@Injectable()
export class NarrationsService extends CrudBaseService<NarrationEntity> {
  constructor(
    @InjectRepository(NarrationEntity)
    repository: Repository<NarrationEntity>,
  ) {
    super(repository);
  }
}
