import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TasksService {
  constructor(@InjectRepository(Task) private repo: Repository<Task>) {}

  async create(userId: number, dto: CreateTaskDto) {
    const task = this.repo.create({ ...dto, user: { id: userId } as any });
    return this.repo.save(task);
  }

  async findAll(userId: number) {
    return this.repo.find({ where: { user: { id: userId } }, order: { createdAt: 'DESC' } });
  }

  async findOne(userId: number, id: number) {
    const task = await this.repo.findOne({ where: { id }, relations: ['user'] });
    if (!task) throw new NotFoundException('Task not found');
    if (task.user.id !== userId) throw new ForbiddenException();
    return task;
  }

  async update(userId: number, id: number, dto: UpdateTaskDto) {
    const task = await this.findOne(userId, id);
    Object.assign(task, dto);
    return this.repo.save(task);
  }

  async remove(userId: number, id: number) {
    const task = await this.findOne(userId, id);
    await this.repo.remove(task);
    return { deleted: true };
  }
}
