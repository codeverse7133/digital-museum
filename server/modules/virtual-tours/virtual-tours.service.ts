import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { VirtualTourEntity } from "../database/entities";
import { CrudBaseService } from "../../shared/crud-base.service";

@Injectable()
export class VirtualToursService extends CrudBaseService<VirtualTourEntity> {
  constructor(
    @InjectRepository(VirtualTourEntity)
    repository: Repository<VirtualTourEntity>,
  ) {
    super(repository);
  }
}
