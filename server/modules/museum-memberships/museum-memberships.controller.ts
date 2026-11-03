import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from "@nestjs/common";
import { JwtAuthGuard } from "../../common/guards/jwt-auth.guard";
import { MuseumMembershipEntity } from "../database/entities";
import { MuseumMembershipsService } from "./museum-memberships.service";

@UseGuards(JwtAuthGuard)
@Controller("museum-memberships")
export class MuseumMembershipsController {
  constructor(private readonly service: MuseumMembershipsService) {}

  @Post()
  create(@Body() body: Partial<MuseumMembershipEntity>) {
    return this.service.create(body);
  }

  @Get()
  findAll(@Query("page") page = "1", @Query("limit") limit = "20") {
    return this.service.findAll(Number(page), Number(limit));
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.service.findOne(id);
  }

  @Patch(":id")
  update(@Param("id") id: string, @Body() body: Partial<MuseumMembershipEntity>) {
    return this.service.update(id, body);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.service.remove(id);
  }
}
