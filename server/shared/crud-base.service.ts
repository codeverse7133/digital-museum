import { Injectable, NotFoundException } from "@nestjs/common";
import { DeepPartial, ObjectLiteral, Repository } from "typeorm";

@Injectable()
export class CrudBaseService<T extends ObjectLiteral> {
  constructor(private readonly repository: Repository<T>) {}

  async create(payload: DeepPartial<T>): Promise<T> {
    const entity = this.repository.create(payload);
    return this.repository.save(entity);
  }

  async findAll(
    page = 1,
    limit = 20,
  ): Promise<{
    data: T[];
    meta: { page: number; limit: number; total: number; totalPages: number };
  }> {
    const take = Math.min(Math.max(limit, 1), 100);
    const currentPage = Math.max(page, 1);
    const [data, total] = await this.repository.findAndCount({
      skip: (currentPage - 1) * take,
      take,
      order: { created_at: "DESC" } as never,
    });

    return {
      data,
      meta: {
        page: currentPage,
        limit: take,
        total,
        totalPages: Math.max(1, Math.ceil(total / take)),
      },
    };
  }

  async findOne(id: string): Promise<T> {
    const entity = await this.repository.findOne({ where: { id } as never });
    if (!entity) {
      throw new NotFoundException("Resource not found");
    }
    return entity;
  }

  async update(id: string, payload: DeepPartial<T>): Promise<T> {
    await this.findOne(id);
    await this.repository.update(id as never, payload as never);
    return this.findOne(id);
  }

  async remove(id: string): Promise<{ deleted: boolean }> {
    await this.findOne(id);
    await this.repository.delete(id as never);
    return { deleted: true };
  }
}
