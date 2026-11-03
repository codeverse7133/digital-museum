import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { ExhibitionEntity } from "../database/entities";
import { CrudBaseService } from "../../shared/crud-base.service";

@Injectable()
export class ExhibitionsService extends CrudBaseService<ExhibitionEntity> {
  constructor(
    @InjectRepository(ExhibitionEntity)
    repository: Repository<ExhibitionEntity>,
  ) {
    super(repository);
  }
}
