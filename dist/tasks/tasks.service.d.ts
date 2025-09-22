import { Repository } from 'typeorm';
import { Task } from './task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
export declare class TasksService {
    private repo;
    constructor(repo: Repository<Task>);
    create(userId: number, dto: CreateTaskDto): Promise<Task>;
    findAll(userId: number): Promise<Task[]>;
    findOne(userId: number, id: number): Promise<Task>;
    update(userId: number, id: number, dto: UpdateTaskDto): Promise<Task>;
    remove(userId: number, id: number): Promise<{
        deleted: boolean;
    }>;
}
