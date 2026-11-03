import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { TourSceneEntity } from "../database/entities";
import { CrudBaseService } from "../../shared/crud-base.service";

@Injectable()
export class TourScenesService extends CrudBaseService<TourSceneEntity> {
  constructor(
    @InjectRepository(TourSceneEntity)
    repository: Repository<TourSceneEntity>,
  ) {
    super(repository);
  }
}
