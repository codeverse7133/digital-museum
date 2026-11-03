import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { MuseumEntity } from "../database/entities";
import { CrudBaseService } from "../../shared/crud-base.service";

@Injectable()
export class MuseumsService extends CrudBaseService<MuseumEntity> {
  constructor(
    @InjectRepository(MuseumEntity)
    repository: Repository<MuseumEntity>,
  ) {
    super(repository);
  }
}
