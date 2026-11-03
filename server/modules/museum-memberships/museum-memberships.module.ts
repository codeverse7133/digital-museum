import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { MuseumMembershipEntity } from "../database/entities";
import { MuseumMembershipsController } from "./museum-memberships.controller";
import { MuseumMembershipsService } from "./museum-memberships.service";

@Module({
  imports: [TypeOrmModule.forFeature([MuseumMembershipEntity])],
  controllers: [MuseumMembershipsController],
  providers: [MuseumMembershipsService],
})
export class MuseumMembershipsModule {}
