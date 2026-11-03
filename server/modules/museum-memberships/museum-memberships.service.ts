import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { MuseumMembershipEntity } from "../database/entities";
import { CrudBaseService } from "../../shared/crud-base.service";

@Injectable()
export class MuseumMembershipsService extends CrudBaseService<MuseumMembershipEntity> {
  constructor(
    @InjectRepository(MuseumMembershipEntity)
    repository: Repository<MuseumMembershipEntity>,
  ) {
    super(repository);
  }
}
