import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { AuditLogEntity } from "../database/entities";
import { CrudBaseService } from "../../shared/crud-base.service";

@Injectable()
export class AuditLogsService extends CrudBaseService<AuditLogEntity> {
  constructor(
    @InjectRepository(AuditLogEntity)
    repository: Repository<AuditLogEntity>,
  ) {
    super(repository);
  }
}
