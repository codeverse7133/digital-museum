import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { TourHotspotEntity } from "../database/entities";
import { CrudBaseService } from "../../shared/crud-base.service";

@Injectable()
export class TourHotspotsService extends CrudBaseService<TourHotspotEntity> {
  constructor(
    @InjectRepository(TourHotspotEntity)
    repository: Repository<TourHotspotEntity>,
  ) {
    super(repository);
  }
}
