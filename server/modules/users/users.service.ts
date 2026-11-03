import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { UserEntity } from "../database/entities";
import { CrudBaseService } from "../../shared/crud-base.service";

@Injectable()
export class UsersService extends CrudBaseService<UserEntity> {
  constructor(
    @InjectRepository(UserEntity)
    usersRepository: Repository<UserEntity>,
  ) {
    super(usersRepository);
  }
}
