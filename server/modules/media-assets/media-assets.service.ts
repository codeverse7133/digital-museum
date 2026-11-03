import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { MediaAssetEntity } from "../database/entities";
import { CrudBaseService } from "../../shared/crud-base.service";

@Injectable()
export class MediaAssetsService extends CrudBaseService<MediaAssetEntity> {
  constructor(
    @InjectRepository(MediaAssetEntity)
    repository: Repository<MediaAssetEntity>,
  ) {
    super(repository);
  }
}
